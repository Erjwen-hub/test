<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthApiController;
use App\Http\Controllers\Api\CatalogApiController;
use App\Http\Controllers\Api\CartApiController;
use App\Http\Controllers\Api\OrderApiController;
use App\Http\Controllers\Api\AdminApiController;
use App\Http\Controllers\Api\AssistantApiController;

Route::get('/test', function () {
    return response()->json(['message' => 'Backend يعمل بنجاح']);
});

Route::post('/register', [AuthApiController::class, 'register']);
Route::post('/login', [AuthApiController::class, 'login']);

Route::get('/products', [CatalogApiController::class, 'index']);
Route::get('/products/{product}', [CatalogApiController::class, 'show']);
Route::get('/assistant/status', [AssistantApiController::class, 'status']);
Route::post('/assistant/chat', [AssistantApiController::class, 'chat']);

Route::get('/pricing', [CartApiController::class, 'pricing']);
Route::middleware('forbid.admin.purchase')->group(function () {
    Route::get('/cart', [CartApiController::class, 'index']);
    Route::post('/coupons/apply', [CartApiController::class, 'applyCoupon']);
    Route::post('/cart/{product}', [CartApiController::class, 'store']);
    Route::patch('/cart/{product}', [CartApiController::class, 'update']);
    Route::delete('/cart/{product}', [CartApiController::class, 'destroy']);
});
Route::get('/user', [AuthApiController::class, 'user']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthApiController::class, 'logout']);
    Route::middleware('forbid.admin.purchase')->group(function () {
        Route::get('/orders', [OrderApiController::class, 'index']);
        Route::get('/orders/{order}', [OrderApiController::class, 'show']);
        Route::post('/checkout', [OrderApiController::class, 'store']);
    });

    Route::prefix('admin')->middleware('admin.permission:admin.access')->group(function () {
        Route::get('/dashboard', [AdminApiController::class, 'dashboard']);
        Route::get('/pricing', [AdminApiController::class, 'pricingSettings']);
        Route::put('/pricing', [AdminApiController::class, 'updatePricingSettings']);
        Route::post('/coupons', [AdminApiController::class, 'storeCoupon']);
        Route::patch('/coupons/{coupon}', [AdminApiController::class, 'updateCoupon']);
        Route::delete('/coupons/{coupon}', [AdminApiController::class, 'destroyCoupon']);
        Route::get('/activity', [AdminApiController::class, 'activityLogs']);

        Route::middleware('admin.permission:manage-users')->group(function () {
            Route::get('/users', [AdminApiController::class, 'users']);
            Route::patch('/users/{user}/role', [AdminApiController::class, 'updateUserRole']);
            Route::get('/roles', [AdminApiController::class, 'roles']);
            Route::put('/roles/{role}/permissions', [AdminApiController::class, 'updateRolePermissions']);
        });

        Route::middleware('admin.permission:manage-products')->group(function () {
            Route::get('/products', [AdminApiController::class, 'products']);
            Route::post('/products', [AdminApiController::class, 'storeProduct']);
            Route::patch('/products/{product}', [AdminApiController::class, 'updateProduct']);
        });

        Route::middleware('admin.permission:manage-orders')->group(function () {
            Route::get('/orders', [AdminApiController::class, 'orders']);
            Route::patch('/orders/{order}', [AdminApiController::class, 'updateOrder']);
        });
    });
});
