<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderConfirmationMail;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertJsonStructure(['name', 'status', 'frontend', 'api']);
    }

    public function test_the_products_api_returns_a_successful_response(): void
    {
        $response = $this->getJson('/api/products');

        $response->assertOk();
        $response->assertJsonStructure(['categories', 'products']);
    }

    public function test_products_api_filters_by_category_price_range_and_stock(): void
    {
        $phones = Category::create(['name' => 'Phones']);
        $laptops = Category::create(['name' => 'Laptops']);
        $availablePhone = Product::create([
            'category_id' => $phones->id,
            'name' => 'Available phone',
            'selling_price' => 150,
            'purchase_price' => 100,
            'quantity' => 3,
            'is_active' => true,
        ]);
        Product::create([
            'category_id' => $phones->id,
            'name' => 'Expensive phone',
            'selling_price' => 250,
            'purchase_price' => 150,
            'quantity' => 2,
            'is_active' => true,
        ]);
        Product::create([
            'category_id' => $phones->id,
            'name' => 'Out of stock phone',
            'selling_price' => 150,
            'purchase_price' => 100,
            'quantity' => 0,
            'is_active' => true,
        ]);
        Product::create([
            'category_id' => $laptops->id,
            'name' => 'Available laptop',
            'selling_price' => 150,
            'purchase_price' => 100,
            'quantity' => 3,
            'is_active' => true,
        ]);

        $this->getJson("/api/products?category={$phones->id}&min_price=100&max_price=200&stock=in_stock")
            ->assertOk()
            ->assertJsonPath('products.total', 1)
            ->assertJsonPath('products.data.0.id', $availablePhone->id)
            ->assertJsonPath('products.data.0.quantity', 3);

        $this->getJson("/api/products?category={$phones->id}&min_price=100&max_price=200&stock=out_of_stock")
            ->assertOk()
            ->assertJsonPath('products.total', 1)
            ->assertJsonPath('products.data.0.quantity', 0);
    }

    public function test_products_api_rejects_an_invalid_price_range(): void
    {
        $this->getJson('/api/products?min_price=200&max_price=100')
            ->assertUnprocessable()
            ->assertJsonValidationErrors('max_price');
    }

    public function test_products_api_search_matches_brand_names(): void
    {
        $category = Category::create(['name' => 'Phones']);
        $brand = Brand::create(['name' => 'Samsung']);
        $product = Product::create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'name' => 'Galaxy S phone',
            'selling_price' => 100,
            'purchase_price' => 80,
            'quantity' => 5,
            'is_active' => true,
        ]);

        $this->getJson('/api/products?search=samsung')
            ->assertOk()
            ->assertJsonPath('products.total', 1)
            ->assertJsonPath('products.data.0.id', $product->id);
    }

    public function test_seeded_catalog_models_are_searchable_with_their_stock_quantities(): void
    {
        $this->seed(DatabaseSeeder::class);

        $models = [
            ['Samsung Galaxy S26 Ultra', 8],
            ['Samsung Galaxy S26+', 4],
            ['Samsung Galaxy A57', 0],
            ['iPhone 18 Pro Max', 5],
            ['iPhone 18 Pro', 3],
            ['iPhone 17', 7],
            ['Apple MacBook Air 13-Inch (M5)', 4],
            ['Dell XPS 13', 3],
            ['Lenovo ThinkBook 14x', 2],
            ['Sony WH-1000XM6', 6],
            ['Bose QuietComfort Ultra Headphones (2nd Gen)', 2],
            ['Apple AirPods Max 2', 4],
        ];
        $imagePaths = [];

        foreach ($models as [$name, $quantity]) {
            $response = $this->getJson('/api/products?search='.rawurlencode($name))
                ->assertOk()
                ->assertJsonFragment(['name' => $name, 'quantity' => $quantity]);
            $product = Product::where('name', $name)->firstOrFail();
            $imagePaths[] = $product->image_path;

            $response->assertJsonFragment(['image_path' => $product->image_path]);
            $relativeImagePath = str_replace('/', DIRECTORY_SEPARATOR, ltrim($product->image_path, '/'));
            $this->assertFileExists(dirname(base_path()).DIRECTORY_SEPARATOR.'frontend'.DIRECTORY_SEPARATOR.$relativeImagePath);
        }

        $this->assertCount(12, array_unique($imagePaths));

        $catalog = $this->getJson('/api/products')->assertOk();
        $catalog->assertJsonCount(3, 'categories');
        $categories = collect($catalog->json('categories'))->keyBy('name');

        foreach ([
            'الهواتف' => 6,
            'الحواسيب واللابتوبات' => 3,
            'السماعات' => 3,
        ] as $categoryName => $expectedCount) {
            $this->getJson('/api/products?category='.$categories[$categoryName]['id'])
                ->assertOk()
                ->assertJsonPath('products.total', $expectedCount);
        }
    }

    public function test_demo_admin_can_authenticate_and_registration_gets_customer_role(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->withSession([])->postJson('/api/login', [
            'email' => 'admin@example.com',
            'password' => 'AdminDemo2026!',
        ])
            ->assertOk()
            ->assertJsonPath('user.role', 'admin')
            ->assertJsonPath('user.is_primary_admin', true)
            ->assertJsonFragment(['manage-users']);

        $this->postJson('/api/logout')->assertOk();

        $this->withSession([])->postJson('/api/register', [
            'name' => 'New customer',
            'email' => 'new-customer@example.com',
            'password' => 'secret1234',
        ])
            ->assertOk()
            ->assertJsonPath('user.role', 'customer')
            ->assertJsonPath('user.permissions', []);
    }

    public function test_admin_routes_check_permissions_and_protect_primary_admin_access(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@example.com')->firstOrFail();
        $customer = User::where('email', 'customer@example.com')->firstOrFail();
        $editorRole = Role::where('name', 'editor')->firstOrFail();
        $adminRole = Role::where('name', 'admin')->firstOrFail();

        $this->getJson('/api/admin/dashboard')->assertUnauthorized();
        $this->actingAs($customer)->getJson('/api/admin/dashboard')->assertForbidden();
        $this->actingAs($admin)->getJson('/api/admin/dashboard')->assertOk();

        $this->actingAs($admin)
            ->patchJson('/api/admin/users/'.$admin->id.'/role', ['role_id' => $editorRole->id])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('role_id');

        $adminPermissionIds = $adminRole->permissions()
            ->whereNotIn('permission_name', ['admin.access'])
            ->pluck('permissions.id')
            ->all();
        $this->actingAs($admin)
            ->putJson('/api/admin/roles/'.$adminRole->id.'/permissions', [
                'permission_ids' => $adminPermissionIds,
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('permission_ids');
    }

    public function test_admin_can_assign_editor_role_and_editors_are_limited_to_product_permissions(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@example.com')->firstOrFail();
        $customer = User::where('email', 'customer@example.com')->firstOrFail();
        $editorRole = Role::where('name', 'editor')->firstOrFail();

        $this->actingAs($admin)
            ->patchJson('/api/admin/users/'.$customer->id.'/role', ['role_id' => $editorRole->id])
            ->assertOk()
            ->assertJsonPath('user.role.name', 'editor');

        $customer->refresh();
        $this->actingAs($customer)->getJson('/api/admin/products')->assertOk();
        $this->actingAs($customer)->getJson('/api/admin/users')->assertForbidden();
        $this->actingAs($customer)->getJson('/api/admin/orders')->assertForbidden();
    }

    public function test_admin_product_management_updates_stock_and_public_search(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@example.com')->firstOrFail();
        $category = Category::where('name', 'الهواتف')->firstOrFail();
        $brand = Brand::where('name', 'Samsung')->firstOrFail();
        $placeholder = Product::create([
            'category_id' => $category->id,
            'name' => 'هاتف ذكي',
            'selling_price' => 100,
            'purchase_price' => 80,
            'quantity' => 5,
            'is_active' => false,
        ]);

        $this->actingAs($admin)
            ->getJson('/api/admin/products')
            ->assertOk()
            ->assertJsonPath('products.total', 12);
        $this->patchJson('/api/admin/products/'.$placeholder->id, ['is_active' => true])
            ->assertNotFound();

        $created = $this->actingAs($admin)->postJson('/api/admin/products', [
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'name' => 'Admin managed phone',
            'selling_price' => 1000,
            'purchase_price' => 800,
            'quantity' => 2,
            'is_active' => true,
        ])->assertCreated();
        $productId = $created->json('product.id');

        $this->patchJson('/api/admin/products/'.$productId, [
            'quantity' => 9,
            'is_active' => false,
        ])->assertOk()
            ->assertJsonPath('product.quantity', 9)
            ->assertJsonPath('product.is_active', false);

        $this->getJson('/api/products?search=Admin%20managed%20phone')
            ->assertOk()
            ->assertJsonPath('products.total', 0);

        $this->patchJson('/api/admin/products/'.$productId, ['is_active' => true])
            ->assertOk();
        $this->getJson('/api/products?search=Admin%20managed%20phone')
            ->assertOk()
            ->assertJsonPath('products.total', 1)
            ->assertJsonPath('products.data.0.quantity', 9);
    }

    public function test_admin_can_view_and_update_order_status(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@example.com')->firstOrFail();
        $customer = User::where('email', 'customer@example.com')->firstOrFail();
        $product = Product::where('quantity', '>', 0)->firstOrFail();

        $checkout = $this->actingAs($customer)
            ->withSession(['cart' => [(string) $product->id => 1]])
            ->postJson('/api/checkout', [
                'recipient_name' => 'Demo Customer',
                'phone' => '777000111',
                'city' => 'Sanaa',
                'address_line' => 'Test street',
                'payment_method' => 'cash',
            ])
            ->assertCreated();
        $orderId = $checkout->json('order.id');

        $this->actingAs($admin)
            ->getJson('/api/admin/orders')
            ->assertOk()
            ->assertJsonPath('orders.data.0.id', $orderId);

        $this->patchJson('/api/admin/orders/'.$orderId, ['status' => 'shipped'])
            ->assertOk()
            ->assertJsonPath('order.status', 'shipped');
    }

    public function test_guest_cannot_checkout(): void
    {
        $response = $this->postJson('/api/checkout', [
            'recipient_name' => 'Test',
            'phone' => '123',
            'city' => 'Sanaa',
            'address_line' => 'Test address',
            'payment_method' => 'cash',
        ]);

        $response->assertUnauthorized();
    }

    public function test_cart_cannot_exceed_product_stock(): void
    {
        $category = Category::create(['name' => 'Phones']);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Test phone',
            'selling_price' => 100,
            'purchase_price' => 80,
            'quantity' => 1,
            'is_active' => true,
        ]);

        $response = $this->withSession([])->postJson("/api/cart/{$product->id}", ['quantity' => 2]);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors('quantity');
    }

    public function test_checkout_cannot_use_an_inactive_product_from_a_stale_cart(): void
    {
        $category = Category::create(['name' => 'Phones']);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Inactive phone',
            'selling_price' => 100,
            'purchase_price' => 80,
            'quantity' => 5,
            'is_active' => false,
        ]);
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->withSession(['cart' => [(string) $product->id => 1]])
            ->postJson('/api/checkout', [
                'recipient_name' => 'Test',
                'phone' => '123',
                'city' => 'Sanaa',
                'address_line' => 'Test address',
                'payment_method' => 'cash',
            ]);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors('cart');
        $this->assertEquals(5, $product->fresh()->quantity);
    }

    public function test_checkout_rejects_a_deleted_product_from_a_stale_cart(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->withSession(['cart' => ['999999' => 1]])
            ->postJson('/api/checkout', [
                'recipient_name' => 'Test',
                'phone' => '123',
                'city' => 'Sanaa',
                'address_line' => 'Test address',
                'payment_method' => 'cash',
            ]);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors('cart');
    }

    public function test_registered_user_can_authenticate(): void
    {
        $user = User::factory()->create();

        $response = $this->withSession([])->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $response->assertOk();
        $response->assertJsonPath('user.id', $user->id);
    }

    public function test_user_can_register_and_logout(): void
    {
        $registerResponse = $this->withSession([])->postJson('/api/register', [
            'name' => 'أحمد علي',
            'email' => 'ahmed@example.com',
            'password' => 'secret1234',
        ]);

        $registerResponse->assertOk();
        $registerResponse->assertJsonPath('user.email', 'ahmed@example.com');

        $logoutResponse = $this->postJson('/api/logout');
        $logoutResponse->assertOk();
    }

    public function test_admin_can_list_toggle_and_delete_coupons(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@example.com')->firstOrFail();

        $this->actingAs($admin)
            ->getJson('/api/admin/pricing')
            ->assertOk()
            ->assertJsonFragment(['code' => 'YEMEN10', 'is_active' => true])
            ->assertJsonFragment(['code' => 'TECH20', 'is_active' => true]);

        $coupon = \App\Models\Coupon::where('code', 'YEMEN10')->firstOrFail();
        $this->actingAs($admin)
            ->patchJson('/api/admin/coupons/'.$coupon->id, ['is_active' => false])
            ->assertOk()
            ->assertJsonPath('coupon.is_active', false);

        $this->actingAs($admin)
            ->deleteJson('/api/admin/coupons/'.$coupon->id)
            ->assertOk()
            ->assertJsonPath('deleted', true);

        $this->assertDatabaseMissing('coupons', ['code' => 'YEMEN10']);
    }

    public function test_coupon_and_tax_are_calculated_server_side(): void
    {
        $this->seed(DatabaseSeeder::class);
        $category = Category::where('name', 'الهواتف')->firstOrFail();
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Coupon test phone',
            'selling_price' => 1000,
            'purchase_price' => 800,
            'quantity' => 5,
            'is_active' => true,
        ]);

        $cart = $this->withSession([])->postJson("/api/cart/{$product->id}", ['quantity' => 1])
            ->assertOk();
        $coupon = $this->postJson('/api/coupons/apply', ['code' => 'YT10'])
            ->assertOk()
            ->assertJsonPath('subtotal', 1000)
            ->assertJsonPath('discount', 100)
            ->assertJsonPath('tax', 45)
            ->assertJsonPath('total', 945);

        $this->actingAs(User::where('email', 'admin@example.com')->firstOrFail())
            ->putJson('/api/admin/pricing', ['tax_rate' => 10])
            ->assertOk()
            ->assertJsonPath('tax_rate', 10);

        $this->getJson('/api/pricing')
            ->assertOk()
            ->assertJsonPath('discount', 100)
            ->assertJsonPath('tax', 90)
            ->assertJsonPath('total', 990);
    }

    public function test_checkout_sends_customer_and_admin_confirmation_emails(): void
    {
        Mail::fake();
        $this->seed(DatabaseSeeder::class);
        $user = User::where('email', 'customer@example.com')->firstOrFail();
        $product = Product::where('quantity', '>', 0)->firstOrFail();

        $response = $this->actingAs($user)
            ->withSession(['cart' => [(string) $product->id => 1]])
            ->postJson('/api/checkout', [
                'recipient_name' => 'Email Customer',
                'phone' => '777000111',
                'city' => 'Sanaa',
                'address_line' => 'Email test address',
                'payment_method' => 'cash',
            ]);

        $response->assertCreated();
        $response->assertJsonPath('email_status.mode', 'preview');
        $response->assertJsonCount(2, 'email_status.recipients');

        Mail::assertSent(OrderConfirmationMail::class, 2);
        Mail::assertSent(OrderConfirmationMail::class, function (OrderConfirmationMail $mail) use ($user) {
            return !$mail->isAdmin
                && $mail->hasTo($user->email);
        });
        Mail::assertSent(OrderConfirmationMail::class, function (OrderConfirmationMail $mail) {
            return $mail->isAdmin
                && $mail->hasTo('admin@example.com');
        });
    }

    public function test_bank_transfer_checkout_requires_reference_and_saves_receipt(): void
    {
        Storage::fake('local');
        $category = Category::create(['name' => 'ملحقات']);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'سماعات التحويل',
            'selling_price' => 25000,
            'purchase_price' => 18000,
            'quantity' => 3,
            'is_active' => true,
        ]);
        $user = User::factory()->create();

        $missingReference = $this->actingAs($user)
            ->withSession(['cart' => [(string) $product->id => 1]])
            ->postJson('/api/checkout', [
                'recipient_name' => 'أحمد',
                'phone' => '777000111',
                'city' => 'صنعاء',
                'address_line' => 'شارع التحويل',
                'payment_method' => 'bank_transfer',
            ]);
        $missingReference->assertUnprocessable();
        $missingReference->assertJsonValidationErrors('payment_reference');

        $receipt = UploadedFile::fake()->create(
            'transfer-receipt.pdf',
            100,
            'application/pdf'
        );
        $response = $this->actingAs($user)
            ->withSession(['cart' => [(string) $product->id => 1]])
            ->post('/api/checkout', [
                'recipient_name' => 'أحمد',
                'phone' => '777000111',
                'city' => 'صنعاء',
                'address_line' => 'شارع التحويل',
                'payment_method' => 'bank_transfer',
                'payment_reference' => 'BANK-REF-12345',
                'payment_receipt' => $receipt,
            ]);

        $response->assertCreated();
        $payment = $response->json('order.payment');
        $this->assertEquals('BANK-REF-12345', $payment['transaction_id']);
        $this->assertNotEmpty($payment['receipt_path']);
        Storage::disk('local')->assertExists($payment['receipt_path']);
    }

    public function test_authenticated_user_can_complete_checkout_and_view_only_own_orders(): void
    {
        $category = Category::create(['name' => 'ملحقات']);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'سماعات لاسلكية',
            'selling_price' => 25000,
            'purchase_price' => 18000,
            'quantity' => 5,
            'is_active' => true,
        ]);

        $user = User::factory()->create();
        $otherUser = User::factory()->create();

        $this->actingAs($user)
            ->withSession([])
            ->postJson("/api/cart/{$product->id}", ['quantity' => 2])
            ->assertOk()
            ->assertJsonPath('total', 52500);

        $checkoutResponse = $this->actingAs($user)
            ->postJson('/api/checkout', [
                'recipient_name' => 'أحمد',
                'phone' => '777000111',
                'city' => 'صنعاء',
                'district' => 'السبعين',
                'address_line' => 'شارع الستين',
                'payment_method' => 'cash',
            ]);

        $checkoutResponse->assertCreated();
        $orderId = $checkoutResponse->json('order.id');

        $this->assertEquals(3, $product->fresh()->quantity);

        $this->actingAs($user)
            ->getJson("/api/orders/{$orderId}")
            ->assertOk()
            ->assertJsonPath('order.id', $orderId);

        $this->actingAs($otherUser)
            ->getJson("/api/orders/{$orderId}")
            ->assertForbidden();
    }

    public function test_admin_is_forbidden_from_cart_orders_and_checkout_while_keeping_admin_access(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@example.com')->firstOrFail();
        $customer = User::where('email', 'customer@example.com')->firstOrFail();
        $product = Product::where('quantity', '>', 0)->firstOrFail();

        $this->withSession([])->postJson('/api/login', [
            'email' => 'admin@example.com',
            'password' => 'AdminDemo2026!',
        ])
            ->assertOk()
            ->assertJsonPath('user.is_admin', true);

        $this->actingAs($admin)->getJson('/api/cart')->assertForbidden();
        $this->actingAs($admin)->postJson("/api/cart/{$product->id}", ['quantity' => 1])->assertForbidden();
        $this->actingAs($admin)->patchJson("/api/cart/{$product->id}", ['quantity' => 1])->assertForbidden();
        $this->actingAs($admin)->deleteJson("/api/cart/{$product->id}")->assertForbidden();
        $this->actingAs($admin)->postJson('/api/coupons/apply', ['code' => 'YT10'])->assertForbidden();
        $this->actingAs($admin)->getJson('/api/orders')->assertForbidden();
        $this->actingAs($admin)->postJson('/api/checkout', [
            'recipient_name' => 'Admin Test',
            'phone' => '777000111',
            'city' => 'Sanaa',
            'address_line' => 'Test street',
            'payment_method' => 'cash',
        ])->assertForbidden();

        // Admin retains all administration permissions.
        $this->actingAs($admin)->getJson('/api/admin/dashboard')->assertOk();
        $this->actingAs($admin)->getJson('/api/admin/orders')->assertOk();
        $this->actingAs($admin)->getJson('/api/admin/products')->assertOk();

        // Customer creates an order and admin is forbidden from personal order view.
        $checkout = $this->actingAs($customer)
            ->withSession(['cart' => [(string) $product->id => 1]])
            ->postJson('/api/checkout', [
                'recipient_name' => 'Customer Order',
                'phone' => '777000222',
                'city' => 'Sanaa',
                'address_line' => 'Customer street',
                'payment_method' => 'cash',
            ])
            ->assertCreated();
        $orderId = $checkout->json('order.id');

        $this->actingAs($admin)->getJson("/api/orders/{$orderId}")->assertForbidden();
    }
}
