<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\Permission;
use App\Models\Product;
use App\Models\Role;
use App\Models\StoreSetting;
use App\Models\User;
use App\Models\AdminActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\ValidationException;

class AdminApiController extends Controller
{
    private const LEGACY_PLACEHOLDERS = ['هاتف ذكي', 'حاسوب محمول', 'سماعات لاسلكية'];

    private function logActivity(Request $request, string $action, string $description, ?string $subject = null): void
    {
        if (!Schema::hasTable('admin_activity_logs')) {
            return;
        }

        try {
            AdminActivityLog::create([
                'user_id' => $request->user()?->id,
                'action' => $action,
                'subject' => $subject,
                'description' => $description,
                'ip_address' => $request->ip(),
            ]);
        } catch (\Throwable) {
            // Never block admin actions if activity logging cannot write.
        }
    }

    public function dashboard(): JsonResponse
    {
        return response()->json([
            'users' => User::count(),
            'products' => Product::whereNotIn('name', self::LEGACY_PLACEHOLDERS)->count(),
            'active_products' => Product::whereNotIn('name', self::LEGACY_PLACEHOLDERS)
                ->where('is_active', true)
                ->count(),
            'orders' => Order::count(),
            'pending_orders' => Order::where('status', 'pending')->count(),
        ]);
    }

    public function users(): JsonResponse
    {
        return response()->json([
            'users' => User::with('role:id,name')
                ->orderBy('name')
                ->get(['id', 'name', 'email', 'role_id', 'is_primary_admin', 'created_at']),
            'roles' => Role::orderBy('name')->get(['id', 'name', 'description']),
        ]);
    }

    public function updateUserRole(Request $request, User $user): JsonResponse
    {
        $data = $request->validate([
            'role_id' => ['required', 'integer', 'exists:roles,id'],
        ]);
        $nextRole = Role::findOrFail($data['role_id']);
        $currentRole = $user->role;

        if ($user->is_primary_admin && $nextRole->name !== 'admin') {
            throw ValidationException::withMessages([
                'role_id' => 'The primary administrator role cannot be changed.',
            ]);
        }

        if ($currentRole?->name === 'admin' && $nextRole->name !== 'admin') {
            $otherAdmins = User::where('role_id', $user->role_id)
                ->whereKeyNot($user->id)
                ->count();

            if ($otherAdmins === 0) {
                throw ValidationException::withMessages([
                    'role_id' => 'At least one administrator must remain.',
                ]);
            }
        }

        $user->update(['role_id' => $nextRole->id]);
        $this->logActivity(
            $request,
            'user.role.updated',
            'تم تغيير دور المستخدم '.$user->name.' إلى '.$nextRole->name,
            $user->email
        );

        return response()->json(['user' => $user->fresh()->load('role:id,name')]);
    }

    public function roles(): JsonResponse
    {
        return response()->json([
            'roles' => Role::with('permissions:id,permission_name,description')
                ->orderBy('name')
                ->get(),
            'permissions' => Permission::orderBy('permission_name')->get(['id', 'permission_name', 'description']),
        ]);
    }

    public function updateRolePermissions(Request $request, Role $role): JsonResponse
    {
        $data = $request->validate([
            'permission_ids' => ['required', 'array'],
            'permission_ids.*' => ['integer', 'distinct', 'exists:permissions,id'],
        ]);

        if ($role->name === 'admin') {
            $requiredPermissions = Permission::whereIn('permission_name', ['admin.access', 'manage-users'])
                ->pluck('id')
                ->all();

            if (array_diff($requiredPermissions, $data['permission_ids']) !== []) {
                throw ValidationException::withMessages([
                    'permission_ids' => 'The administrator role must retain dashboard and user-management access.',
                ]);
            }
        }

        $role->permissions()->sync($data['permission_ids']);
        $this->logActivity(
            $request,
            'role.permissions.updated',
            'تم تحديث صلاحيات دور '.$role->name,
            $role->name
        );

        return response()->json(['role' => $role->fresh()->load('permissions')]);
    }

    public function products(): JsonResponse
    {
        return response()->json([
            'products' => Product::whereNotIn('name', self::LEGACY_PLACEHOLDERS)
                ->with(['category', 'brand'])
                ->latest()
                ->paginate(25),
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'brands' => Brand::where('is_active', true)->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function storeProduct(Request $request): JsonResponse
    {
        $data = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'brand_id' => ['nullable', 'integer', 'exists:brands,id'],
            'name' => ['required', 'string', 'max:255', 'not_in:هاتف ذكي,حاسوب محمول,سماعات لاسلكية'],
            'description' => ['nullable', 'string', 'max:10000'],
            'image_path' => ['nullable', 'string', 'max:2048'],
            'selling_price' => ['required', 'numeric', 'min:0'],
            'purchase_price' => ['nullable', 'numeric', 'min:0'],
            'quantity' => ['sometimes', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);
        if (($data['purchase_price'] ?? null) === null) {
            $data['purchase_price'] = 0;
        }

        $product = Product::create($data + [
            'purchase_price' => 0,
            'quantity' => 0,
            'is_active' => true,
        ]);
        $this->logActivity(
            $request,
            'product.created',
            'تمت إضافة المنتج '.$product->name,
            (string) $product->id
        );

        return response()->json([
            'product' => $product->load(['category', 'brand']),
        ], 201);
    }

    public function updateProduct(Request $request, Product $product): JsonResponse
    {
        abort_if(in_array($product->name, self::LEGACY_PLACEHOLDERS, true), 404);

        $data = $request->validate([
            'category_id' => ['sometimes', 'required', 'integer', 'exists:categories,id'],
            'brand_id' => ['sometimes', 'nullable', 'integer', 'exists:brands,id'],
            'name' => ['sometimes', 'required', 'string', 'max:255', 'not_in:هاتف ذكي,حاسوب محمول,سماعات لاسلكية'],
            'description' => ['sometimes', 'nullable', 'string', 'max:10000'],
            'image_path' => ['sometimes', 'nullable', 'string', 'max:2048'],
            'selling_price' => ['sometimes', 'required', 'numeric', 'min:0'],
            'purchase_price' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'quantity' => ['sometimes', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);
        if (array_key_exists('purchase_price', $data) && $data['purchase_price'] === null) {
            $data['purchase_price'] = 0;
        }

        $product->update($data);
        $this->logActivity(
            $request,
            'product.updated',
            'تم تحديث المنتج '.$product->name,
            (string) $product->id
        );

        return response()->json([
            'product' => $product->fresh()->load(['category', 'brand']),
        ]);
    }

    public function orders(): JsonResponse
    {
        return response()->json([
            'orders' => Order::with(['user:id,name,email', 'address', 'items.product', 'payment'])
                ->latest()
                ->paginate(25),
        ]);
    }

    public function pricingSettings(): JsonResponse
    {
        return response()->json([
            'tax_rate' => (float) (StoreSetting::where('key', 'tax_rate')->value('value') ?? 5),
            'bank_name' => StoreSetting::where('key', 'bank_name')->value('value') ?? 'بنك الكريمي',
            'bank_account_name' => StoreSetting::where('key', 'bank_account_name')->value('value') ?? 'Yemen Technology Store',
            'bank_iban' => StoreSetting::where('key', 'bank_iban')->value('value') ?? 'YE00 0000 0000 0000 0000 0000 0000',
            'coupons' => Coupon::orderBy('code')->get(),
        ]);
    }

    public function updatePricingSettings(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tax_rate' => ['required', 'numeric', 'min:0', 'max:100'],
            'bank_name' => ['sometimes', 'nullable', 'string', 'max:255'],
            'bank_account_name' => ['sometimes', 'nullable', 'string', 'max:255'],
            'bank_iban' => ['sometimes', 'nullable', 'string', 'max:255'],
        ]);
        StoreSetting::updateOrCreate(['key' => 'tax_rate'], ['value' => (string) $data['tax_rate']]);
        foreach (['bank_name', 'bank_account_name', 'bank_iban'] as $key) {
            if (array_key_exists($key, $data)) {
                StoreSetting::updateOrCreate(['key' => $key], ['value' => (string) $data[$key]]);
            }
        }
        $this->logActivity(
            $request,
            'pricing.updated',
            'تم تحديث نسبة الضريبة وبيانات التحويل البنكي',
            'pricing'
        );
        return response()->json([
            'tax_rate' => (float) $data['tax_rate'],
            'bank_name' => StoreSetting::where('key', 'bank_name')->value('value') ?? 'بنك الكريمي',
            'bank_account_name' => StoreSetting::where('key', 'bank_account_name')->value('value') ?? 'Yemen Technology Store',
            'bank_iban' => StoreSetting::where('key', 'bank_iban')->value('value') ?? 'YE00 0000 0000 0000 0000 0000 0000',
        ]);
    }

    public function storeCoupon(Request $request): JsonResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:64', 'unique:coupons,code'],
            'type' => ['required', 'in:percent,fixed'],
            'value' => ['required', 'numeric', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);
        $data['code'] = strtoupper(trim($data['code']));
        $coupon = Coupon::create([
            ...$data,
            'is_active' => $data['is_active'] ?? true,
        ]);
        $this->logActivity(
            $request,
            'coupon.created',
            'تمت إضافة الكوبون '.$coupon->code,
            $coupon->code
        );
        return response()->json(['coupon' => $coupon], 201);
    }

    public function updateCoupon(Request $request, Coupon $coupon): JsonResponse
    {
        $data = $request->validate([
            'code' => ['sometimes', 'required', 'string', 'max:64', 'unique:coupons,code,'.$coupon->id],
            'type' => ['sometimes', 'required', 'in:percent,fixed'],
            'value' => ['sometimes', 'required', 'numeric', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);
        if (array_key_exists('code', $data)) {
            $data['code'] = strtoupper(trim($data['code']));
        }
        $coupon->update($data);
        $this->logActivity(
            $request,
            'coupon.updated',
            'تم تحديث الكوبون '.$coupon->code,
            $coupon->code
        );
        return response()->json(['coupon' => $coupon->fresh()]);
    }

    public function destroyCoupon(Request $request, Coupon $coupon): JsonResponse
    {
        $code = $coupon->code;
        $coupon->delete();
        $this->logActivity($request, 'coupon.deleted', 'تم حذف الكوبون '.$code, $code);
        return response()->json(['deleted' => true]);
    }

    public function activityLogs(): JsonResponse
    {
        if (!Schema::hasTable('admin_activity_logs')) {
            return response()->json(['logs' => []]);
        }

        return response()->json([
            'logs' => AdminActivityLog::with('user:id,name,email')
                ->latest()
                ->limit(100)
                ->get(),
        ]);
    }

    public function updateOrder(Request $request, Order $order): JsonResponse
    {
        $data = $request->validate([
            'status' => ['required', 'in:pending,processing,shipped,completed,cancelled'],
        ]);

        $order->update($data);
        $this->logActivity(
            $request,
            'order.status.updated',
            'تم تحديث حالة الطلب #'.$order->id.' إلى '.$data['status'],
            (string) $order->id
        );

        return response()->json([
            'order' => $order->fresh()->load(['user:id,name,email', 'address', 'items.product', 'payment']),
        ]);
    }
}
