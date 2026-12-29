<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ForbidAdminPurchase
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user() ?? $request->user('sanctum');

        if ($user?->isAdmin()) {
            return response()->json([
                'message' => 'لا يُسمح لحساب المدير بإجراء عمليات الشراء أو استخدام السلة والطلبات الشخصية.',
            ], 403);
        }

        return $next($request);
    }
}
