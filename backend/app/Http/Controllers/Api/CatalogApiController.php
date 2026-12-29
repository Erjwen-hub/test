<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class CatalogApiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'category' => ['sometimes', 'nullable', 'integer', 'exists:categories,id'],
            'search' => ['sometimes', 'nullable', 'string', 'max:255'],
            'min_price' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'max_price' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'stock' => ['sometimes', 'nullable', 'in:in_stock,out_of_stock'],
        ]);

        if (
            isset($filters['min_price'], $filters['max_price'])
            && (float) $filters['min_price'] > (float) $filters['max_price']
        ) {
            throw ValidationException::withMessages([
                'max_price' => 'يجب أن يكون الحد الأعلى للسعر أكبر من الحد الأدنى أو مساويًا له.',
            ]);
        }

        $products = Product::query()
            ->with(['category', 'brand'])
            ->where('is_active', true)
            ->when(!empty($filters['category']), fn ($query) => $query->where('category_id', $filters['category']))
            ->when(!empty($filters['search']), function ($query) use ($filters) {
                $pattern = '%'.mb_strtolower($filters['search']).'%';
                $query->where(function ($subQuery) use ($pattern) {
                    $subQuery->whereRaw('LOWER(name) LIKE ?', [$pattern])
                        ->orWhereRaw("LOWER(COALESCE(description, '')) LIKE ?", [$pattern])
                        ->orWhereHas('brand', fn ($brandQuery) => $brandQuery->whereRaw('LOWER(name) LIKE ?', [$pattern]));
                });
            })
            ->when(isset($filters['min_price']), fn ($query) => $query->where('selling_price', '>=', $filters['min_price']))
            ->when(isset($filters['max_price']), fn ($query) => $query->where('selling_price', '<=', $filters['max_price']))
            ->when(($filters['stock'] ?? null) === 'in_stock', fn ($query) => $query->where('quantity', '>', 0))
            ->when(($filters['stock'] ?? null) === 'out_of_stock', fn ($query) => $query->where('quantity', '=', 0))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return response()->json([
            'categories' => Category::whereIn('name', [
                'الهواتف',
                'الحواسيب واللابتوبات',
                'السماعات',
            ])->withCount([
                'products as active_products_count' => fn ($query) => $query->where('is_active', true),
            ])->get(),
            'products' => $products,
        ]);
    }

    public function show(Product $product): JsonResponse
    {
        abort_unless($product->is_active, 404);

        $product->load(['category', 'brand']);
        $related = Product::where('is_active', true)
            ->where('category_id', $product->category_id)
            ->whereKeyNot($product->id)
            ->limit(4)
            ->get();

        return response()->json([
            'product' => $product,
            'related' => $related,
        ]);
    }
}
