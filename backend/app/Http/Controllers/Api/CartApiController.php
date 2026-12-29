<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\StoreSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class CartApiController extends Controller
{
    private function taxRate(): float
    {
        $value = StoreSetting::where('key', 'tax_rate')->value('value');
        return max(0, min(100, (float) ($value ?? 5)));
    }

    private function findCoupon(string $code): ?Coupon
    {
        $now = now();
        return Coupon::where('code', mb_strtoupper(trim($code)))
            ->where('is_active', true)
            ->where(fn ($query) => $query->whereNull('starts_at')->orWhere('starts_at', '<=', $now))
            ->where(fn ($query) => $query->whereNull('expires_at')->orWhere('expires_at', '>=', $now))
            ->first();
    }

    private function calculatePricing(float $subtotal, ?string $couponCode): array
    {
        $discount = 0;
        $coupon = $couponCode ? $this->findCoupon($couponCode) : null;
        if ($coupon) {
            $discount = $coupon->type === 'fixed'
                ? min($subtotal, (float) $coupon->value)
                : round($subtotal * ((float) $coupon->value / 100), 2);
        }
        $taxable = max(0, $subtotal - $discount);
        $tax = round($taxable * ($this->taxRate() / 100), 2);
        return [
            'subtotal' => round($subtotal, 2),
            'discount' => round($discount, 2),
            'tax' => round($tax, 2),
            'total' => round($taxable + $tax, 2),
            'coupon_code' => $coupon?->code,
            'tax_rate' => $this->taxRate(),
        ];
    }

    public function pricing(Request $request): JsonResponse
    {
        $subtotal = (float) collect($this->cartResponse($request)['items'])
            ->sum('subtotal');
        $code = trim((string) ($request->query('coupon', '') ?: $request->session()->get('coupon_code', '')));
        return response()->json([
            ...$this->calculatePricing($subtotal, $code ?: null),
            'bank_name' => StoreSetting::where('key', 'bank_name')->value('value') ?? 'بنك الكريمي',
            'bank_account_name' => StoreSetting::where('key', 'bank_account_name')->value('value') ?? 'Yemen Technology Store',
            'bank_iban' => StoreSetting::where('key', 'bank_iban')->value('value') ?? 'YE00 0000 0000 0000 0000 0000 0000',
        ]);
    }

    public function applyCoupon(Request $request): JsonResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:64'],
        ]);
        $coupon = $this->findCoupon($data['code']);
        if (!$coupon) {
            throw ValidationException::withMessages([
                'code' => 'رمز الخصم غير صالح أو منتهي.',
            ]);
        }
        $request->session()->put('coupon_code', $coupon->code);
        $response = $this->cartResponse($request);
        $subtotal = (float) collect($response['items'])->sum('subtotal');
        $pricing = $this->calculatePricing($subtotal, $coupon->code);
        return response()->json(['items' => $response['items'], ...$pricing]);
    }

    public function index(Request $request): JsonResponse
    {
        return response()->json($this->cartResponse($request));
    }

    public function store(Request $request, Product $product): JsonResponse
    {
        abort_unless($product->is_active, 404);

        $data = $request->validate([
            'quantity' => ['sometimes', 'integer', 'min:1', 'max:99'],
        ], [
            'quantity.integer' => 'الكمية يجب أن تكون رقمًا صحيحًا.',
            'quantity.min' => 'الحد الأدنى للكمية هو 1.',
            'quantity.max' => 'الحد الأقصى للكمية هو 99.',
        ]);
        $quantity = $data['quantity'] ?? 1;
        $cart = $request->session()->get('cart', []);
        $newQuantity = ($cart[(string) $product->id] ?? 0) + $quantity;
        if ($newQuantity > $product->quantity) {
            throw ValidationException::withMessages([
                'quantity' => "الكمية المتاحة لهذا المنتج هي {$product->quantity}.",
            ]);
        }
        $cart[(string) $product->id] = $newQuantity;
        $request->session()->put('cart', $cart);

        return response()->json($this->cartResponse($request));
    }

    public function update(Request $request, Product $product): JsonResponse
    {
        abort_unless($product->is_active, 404);

        $data = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ], [
            'quantity.required' => 'يرجى تحديد الكمية.',
            'quantity.integer' => 'الكمية يجب أن تكون رقمًا صحيحًا.',
            'quantity.min' => 'الحد الأدنى للكمية هو 1.',
            'quantity.max' => 'الحد الأقصى للكمية هو 99.',
        ]);
        if ($data['quantity'] > $product->quantity) {
            throw ValidationException::withMessages([
                'quantity' => "الكمية المتاحة لهذا المنتج هي {$product->quantity}.",
            ]);
        }
        $cart = $request->session()->get('cart', []);
        $cart[(string) $product->id] = $data['quantity'];
        $request->session()->put('cart', $cart);

        return response()->json($this->cartResponse($request));
    }

    public function destroy(Request $request, Product $product): JsonResponse
    {
        $cart = $request->session()->get('cart', []);
        unset($cart[(string) $product->id]);
        $request->session()->put('cart', $cart);

        return response()->json($this->cartResponse($request));
    }

    private function cartResponse(Request $request): array
    {
        $cart = $request->session()->get('cart', []);
        $products = Product::with('category')->whereIn('id', array_keys($cart))->get()->keyBy('id');
        $items = [];
        $total = 0;
        $cleanCart = [];

        foreach ($cart as $productId => $quantity) {
            $product = $products->get((int) $productId);
            if (!$product || !$product->is_active) {
                continue;
            }

            $validQuantity = filter_var($quantity, FILTER_VALIDATE_INT);
            if (
                $validQuantity === false
                || $validQuantity < 1
            ) {
                continue;
            }

            $validQuantity = min($validQuantity, $product->quantity);
            if ($validQuantity < 1) {
                continue;
            }

            $cleanCart[(string) $product->id] = $validQuantity;
            $subtotal = (float) $product->selling_price * $validQuantity;
            $total += $subtotal;
            $items[] = [
                'product' => $product,
                'quantity' => $validQuantity,
                'subtotal' => $subtotal,
            ];
        }

        $request->session()->put('cart', $cleanCart);
        $couponCode = $request->session()->get('coupon_code');
        $pricing = $this->calculatePricing((float) $total, $couponCode ?: null);

        return ['items' => $items, ...$pricing];
    }
}
