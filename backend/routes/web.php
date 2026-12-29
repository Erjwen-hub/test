<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name' => 'Yemen Technology API',
        'status' => 'running',
        'frontend' => 'http://127.0.0.1:5173',
        'api' => url('/api'),
    ]);
});
