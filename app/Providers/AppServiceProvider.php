<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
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
        // Canonical tags and the sitemap must always point at the primary domain,
        // even when a visitor arrives via www., http:// or a server IP.
        if ($this->app->isProduction()) {
            URL::forceRootUrl(config('app.url'));
            URL::forceScheme('https');
        }

        // Each lookup is a live request to Facebook; too many from one server IP gets it blocked.
        RateLimiter::for('fb-video', fn (Request $request) => [
            Limit::perMinute(6)->by($request->ip())->response(fn () => response()->json(['message' => 'Too many requests. Please wait a minute and try again.'], 429)),
            Limit::perDay(60)->by($request->ip())->response(fn () => response()->json(['message' => 'Daily limit reached. Please try again tomorrow.'], 429)),
        ]);
    }
}
