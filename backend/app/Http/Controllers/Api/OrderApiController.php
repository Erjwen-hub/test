<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Address;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Product;
use App\Models\StoreSetting;
use App\Mail\OrderConfirmationMail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

class OrderApiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $orders = $request->user()->orders()->with(['items.product', 'payment'])->latest()->get();
        return response()->json(['orders' => $orders]);
    }

    public function show(Request $request, Order $order): JsonResponse
    {
        abort_unless($order->user_id === $request->user()->id, 403);
        $order->load(['address', 'items.product', 'payment']);
        return response()->json(['order' => $order]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'recipient_name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:30'],
            'city' => ['required', 'string', 'max:255'],
            'district' => ['nullable', 'string', 'max:255'],
            'address_line' => ['required', 'string', 'max:1000'],
            'payment_method' => ['required', 'in:cash,bank_transfer'],
            'payment_reference' => ['nullable', 'required_if:payment_method,bank_transfer', 'string', 'max:255'],
            'payment_receipt' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:5120'],
            'coupon_code' => ['nullable', 'string', 'max:64'],
        ], [
            'recipient_name.required' => 'يرجى إدخال اسم المستلم.',
            'phone.required' => 'يرجى إدخال رقم الهاتف.',
            'city.required' => 'يرجى إدخال المدينة.',
            'address_line.required' => 'يرجى إدخال العنوان التفصيلي.',
            'payment_method.required' => 'يرجى اختيار طريقة الدفع.',
            'payment_method.in' => 'طريقة الدفع المختارة غير صالحة.',
        ]);

        $cart = $request->session()->get('cart', []);
        if ($cart === []) {
            return response()->json(['message' => 'السلة فارغة'], 422);
        }

        $order = DB::transaction(function () use ($request, $data, $cart) {
            $products = Product::whereIn('id', array_keys($cart))->lockForUpdate()->get()->keyBy('id');
            $items = [];
            $total = 0;

            foreach ($cart as $productId => $quantity) {
                $product = $products->get((int) $productId);
                if (!$product) {
                    throw ValidationException::withMessages([
                        'cart' => 'يحتوي السلة على منتج لم يعد متاحًا.',
                    ]);
                }
                $quantity = filter_var($quantity, FILTER_VALIDATE_INT);
                if (
                    $quantity === false
                    || $quantity < 1
                    || !$product->is_active
                    || $quantity > $product->quantity
                ) {
                    throw ValidationException::withMessages([
                        'cart' => "الكمية المتاحة للمنتج {$product->name} غير كافية.",
                    ]);
                }
                $subtotal = (float) $product->selling_price * (int) $quantity;
                $total += $subtotal;
                $items[] = [$product, (int) $quantity];
            }

            if ($items === []) {
                throw ValidationException::withMessages(['cart' => 'السلة فارغة']);
            }

            $request->user()->addresses()->update(['is_default' => false]);

            $address = Address::create([
                'user_id' => $request->user()->id,
                'title' => 'عنوان الطلب',
                'recipient_name' => $data['recipient_name'],
                'phone' => $data['phone'],
                'city' => $data['city'],
                'district' => $data['district'] ?? null,
                'address_line' => $data['address_line'],
                'is_default' => true,
            ]);

            $couponCode = strtoupper(trim((string) ($data['coupon_code'] ?? $cart['coupon_code'] ?? $request->session()->get('coupon_code', ''))));
            $coupon = null;
            if ($couponCode !== '') {
                $coupon = Coupon::where('code', $couponCode)
                    ->where('is_active', true)
                    ->where(fn ($query) => $query->whereNull('starts_at')->orWhere('starts_at', '<=', now()))
                    ->where(fn ($query) => $query->whereNull('expires_at')->orWhere('expires_at', '>=', now()))
                    ->first();
            }
            $discountAmount = 0;
            if ($coupon) {
                $discountAmount = $coupon->type === 'fixed'
                    ? min($total, (float) $coupon->value)
                    : round($total * ((float) $coupon->value / 100), 2);
            }
            $taxableAmount = max(0, $total - $discountAmount);
            $taxRate = max(0, min(100, (float) (StoreSetting::where('key', 'tax_rate')->value('value') ?? 5)));
            $taxAmount = round($taxableAmount * ($taxRate / 100), 2);
            $grandTotal = round($taxableAmount + $taxAmount, 2);

            $order = Order::create([
                'user_id' => $request->user()->id,
                'address_id' => $address->id,
                'total' => $grandTotal,
                'status' => 'pending',
                'coupon_code' => $coupon?->code,
                'discount_amount' => $discountAmount,
                'tax_amount' => $taxAmount,
            ]);

            foreach ($items as [$product, $quantity]) {
                $order->items()->create([
                    'product_id' => $product->id,
                    'quantity' => $quantity,
                    'price' => $product->selling_price,
                    'discount' => 0,
                    'costs' => 0,
                    'shipping_cost' => 0,
                ]);
                $product->decrement('quantity', $quantity);
            }

            $receiptPath = null;
            if ($request->hasFile('payment_receipt')) {
                $receiptPath = $request->file('payment_receipt')->store('payment_receipts', 'local');
            }

            Payment::create([
                'order_id' => $order->id,
                'amount' => $grandTotal,
                'payment_status' => 'pending',
                'payment_method' => $data['payment_method'],
                'transaction_id' => $data['payment_reference'] ?? null,
                'receipt_path' => $receiptPath,
            ]);

            return $order;
        });

        $request->session()->forget('cart');
        $request->session()->forget('coupon_code');
        $order->load(['address', 'items.product', 'payment']);
        $order->loadMissing('user');

        $previewMode = in_array(config('mail.default'), ['log', 'array'], true);
        $adminAddress = trim((string) config('mail.admin_address', 'admin@example.com'));
        $emailRecipients = [];

        try {
            if ($request->user()?->email) {
                Mail::to($request->user()->email)->send(new OrderConfirmationMail($order, false));
                $emailRecipients[] = $request->user()->email;
            }
            if ($adminAddress !== '' && $adminAddress !== $request->user()?->email) {
                Mail::to($adminAddress)->send(new OrderConfirmationMail($order, true));
                $emailRecipients[] = $adminAddress;
            }
        } catch (\Throwable $exception) {
            report($exception);
        }

        return response()->json([
            'order' => $order,
            'email_status' => [
                'mode' => $previewMode ? 'preview' : 'sent',
                'recipients' => $emailRecipients,
                'message' => $previewMode
                    ? 'معاينة الإيميل: لم تُرسل رسالة خارجية لأن إعداد البريد الحالي يستخدم وضع السجل (log). ستظهر نسخة الإيميل في سجل Laravel.'
                    : 'تم تجهيز إرسال تأكيد الطلب عبر إعدادات البريد.',
            ],
        ], 201);
    }
}
