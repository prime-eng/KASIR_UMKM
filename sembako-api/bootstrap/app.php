<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        
        // 1. STATEFUL API (Wajib untuk Sanctum agar React bisa baca cookie/session)
        $middleware->statefulApi();

        // 2. REDIRECT GUESTS (Jika user belum login, paksa balikan JSON 401 bukannya melempar ke halaman login)
        $middleware->redirectGuestsTo(function (Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized. Silakan login terlebih dahulu.'
                ], 401);
            }
        });

        // 3. ALIAS MIDDLEWARE (Daftarkan middleware buatan lo di sini)
        $middleware->alias([
            'role' => \App\Http\Middleware\CheckRole::class,
        ]);

        // 4. PENGATURAN TAMBAHAN (Opsional: Memastikan CSRF dikecualikan untuk API jika perlu)
        $middleware->validateCsrfTokens(except: [
            'api/*',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // Handling error global jika diperlukan
    })->create();