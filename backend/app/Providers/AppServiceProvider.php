<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Limiter default untuk seluruh endpoint /api/* (dipakai oleh throttleApi()).
        // 60 request per menit, dihitung per user bila sudah login, selain itu per IP.
        RateLimiter::for('api', function (Request $request) {
            return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
        });

        // Brute force login: kunci per email + per IP, sehingga guesses username
        // maupun spray dari banyak IP akan sama-sama terhambat.
        RateLimiter::for('login', function (Request $request) {
            $email = strtolower((string) $request->input('email'));

            return Limit::perMinute(5)->by($email.'|'.$request->ip())->response(
                fn () => response()->json([
                    'status' => 'error',
                    'message' => 'Terlalu banyak percobaan login. Coba lagi dalam 1 menit.',
                ], 429)
            );
        });

        RateLimiter::for('register', function (Request $request) {
            return Limit::perMinute(3)->by($request->ip())->response(
                fn () => response()->json([
                    'status' => 'error',
                    'message' => 'Terlalu banyak permintaan pendaftaran. Coba lagi nanti.',
                ], 429)
            );
        });

        RateLimiter::for('social', function (Request $request) {
            return Limit::perMinute(5)->by(strtolower((string) $request->input('email')).'|'.$request->ip())->response(
                fn () => response()->json([
                    'status' => 'error',
                    'message' => 'Terlalu banyak permintaan. Coba lagi dalam 1 menit.',
                ], 429)
            );
        });
    }
}
