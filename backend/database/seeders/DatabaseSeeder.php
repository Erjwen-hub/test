<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Permission;
use App\Models\Product;
use App\Models\Role;
use App\Models\StoreSetting;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        StoreSetting::updateOrCreate(['key' => 'tax_rate'], ['value' => '5']);
        Coupon::updateOrCreate(
            ['code' => 'YT10'],
            ['type' => 'percent', 'value' => 10, 'is_active' => true]
        );
        Coupon::updateOrCreate(
            ['code' => 'YEMEN10'],
            ['type' => 'percent', 'value' => 10, 'is_active' => true]
        );
        Coupon::updateOrCreate(
            ['code' => 'TECH20'],
            ['type' => 'percent', 'value' => 20, 'is_active' => true]
        );
        $permissions = [
            'admin.access' => 'Access the administration dashboard',
            'manage-users' => 'View users and manage roles and permissions',
            'manage-products' => 'Create and update store products and inventory',
            'manage-orders' => 'View orders and update their status',
        ];
        foreach ($permissions as $name => $description) {
            Permission::updateOrCreate(
                ['permission_name' => $name],
                ['description' => $description]
            );
        }
        $permissionIds = Permission::whereIn('permission_name', array_keys($permissions))
            ->pluck('id', 'permission_name');

        $adminRole = Role::updateOrCreate(
            ['name' => 'admin'],
            ['description' => 'Full access to store administration']
        );
        $editorRole = Role::updateOrCreate(
            ['name' => 'editor'],
            ['description' => 'Can manage products and inventory']
        );
        $customerRole = Role::updateOrCreate(
            ['name' => 'customer'],
            ['description' => 'Store customer account']
        );
        $adminRole->permissions()->sync($permissionIds->values());
        $editorRole->permissions()->sync([
            $permissionIds['admin.access'],
            $permissionIds['manage-products'],
        ]);
        $customerRole->permissions()->sync([]);

        if (app()->environment(['local', 'testing'])) {
            User::updateOrCreate(
                ['email' => 'admin@example.com'],
                [
                    'name' => 'Demo Administrator',
                    'password' => 'AdminDemo2026!',
                    'role_id' => $adminRole->id,
                    'is_primary_admin' => true,
                ]
            );
            User::updateOrCreate(
                ['email' => 'customer@example.com'],
                [
                    'name' => 'Demo Customer',
                    'password' => 'CustomerDemo2026!',
                    'role_id' => $customerRole->id,
                    'is_primary_admin' => false,
                ]
            );
        }

        $phones = Category::firstOrCreate(['name' => 'الهواتف']);
        $laptops = $this->categoryWithLegacyName('الحواسيب واللابتوبات', 'الحواسيب');
        $headphones = $this->categoryWithLegacyName('السماعات', 'سماعات');

        Product::whereIn('name', ['هاتف ذكي', 'حاسوب محمول', 'سماعات لاسلكية'])
            ->update(['is_active' => false]);

        $brands = [];
        foreach (['Samsung', 'Apple', 'Dell', 'Lenovo', 'Sony', 'Bose'] as $brandName) {
            $brands[$brandName] = Brand::firstOrCreate(['name' => $brandName]);
        }

        $products = [
            ['name' => 'Samsung Galaxy S26 Ultra', 'brand' => 'Samsung', 'category' => $phones, 'price' => 750000, 'cost' => 650000, 'quantity' => 8, 'image' => 'galaxy-s26-ultra.svg'],
            ['name' => 'Samsung Galaxy S26+', 'brand' => 'Samsung', 'category' => $phones, 'price' => 650000, 'cost' => 560000, 'quantity' => 4, 'image' => 'galaxy-s26-plus.svg'],
            ['name' => 'Samsung Galaxy A57', 'brand' => 'Samsung', 'category' => $phones, 'price' => 280000, 'cost' => 230000, 'quantity' => 0, 'image' => 'galaxy-a57.svg'],
            ['name' => 'iPhone 18 Pro Max', 'brand' => 'Apple', 'category' => $phones, 'price' => 1100000, 'cost' => 980000, 'quantity' => 5, 'image' => 'iphone-18-pro-max.svg'],
            ['name' => 'iPhone 18 Pro', 'brand' => 'Apple', 'category' => $phones, 'price' => 980000, 'cost' => 870000, 'quantity' => 3, 'image' => 'iphone-18-pro.svg'],
            ['name' => 'iPhone 17', 'brand' => 'Apple', 'category' => $phones, 'price' => 720000, 'cost' => 630000, 'quantity' => 7, 'image' => 'iphone-17.svg'],
            ['name' => 'Apple MacBook Air 13-Inch (M5)', 'brand' => 'Apple', 'category' => $laptops, 'price' => 850000, 'cost' => 750000, 'quantity' => 4, 'image' => 'macbook-air-m5.svg'],
            ['name' => 'Dell XPS 13', 'brand' => 'Dell', 'category' => $laptops, 'price' => 790000, 'cost' => 690000, 'quantity' => 3, 'image' => 'dell-xps-13.svg'],
            ['name' => 'Lenovo ThinkBook 14x', 'brand' => 'Lenovo', 'category' => $laptops, 'price' => 620000, 'cost' => 540000, 'quantity' => 2, 'image' => 'lenovo-thinkbook-14x.svg'],
            ['name' => 'Sony WH-1000XM6', 'brand' => 'Sony', 'category' => $headphones, 'price' => 210000, 'cost' => 175000, 'quantity' => 6, 'image' => 'sony-wh1000xm6.svg'],
            ['name' => 'Bose QuietComfort Ultra Headphones (2nd Gen)', 'brand' => 'Bose', 'category' => $headphones, 'price' => 250000, 'cost' => 210000, 'quantity' => 2, 'image' => 'bose-qc-ultra.svg'],
            ['name' => 'Apple AirPods Max 2', 'brand' => 'Apple', 'category' => $headphones, 'price' => 290000, 'cost' => 245000, 'quantity' => 4, 'image' => 'airpods-max-2.svg'],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(
                ['name' => $product['name']],
                [
                    'category_id' => $product['category']->id,
                    'brand_id' => $brands[$product['brand']]->id,
                    'description' => $product['name'],
                    'image_path' => '/public/images/products/'.$product['image'],
                    'selling_price' => $product['price'],
                    'purchase_price' => $product['cost'],
                    'quantity' => $product['quantity'],
                    'is_active' => true,
                ]
            );
        }
    }

    private function categoryWithLegacyName(string $name, string $legacyName): Category
    {
        $category = Category::firstOrCreate(['name' => $name]);
        $legacyCategory = Category::where('name', $legacyName)
            ->whereKeyNot($category->id)
            ->first();

        if ($legacyCategory) {
            Product::where('category_id', $legacyCategory->id)
                ->update(['category_id' => $category->id]);
            $legacyCategory->delete();
        }

        return $category;
    }
}
