<?php

use App\Http\Controllers\FacebookVideoController;
use App\Http\Controllers\ToolController;
use Illuminate\Support\Facades\Route;

Route::view('/', 'home')->name('home');

Route::post('/tools/facebook-video-downloader/fetch', FacebookVideoController::class)
    ->middleware('throttle:fb-video')
    ->name('tools.fb-video.fetch');

Route::get('/tools', [ToolController::class, 'index'])->name('tools.index');
Route::get('/tools/{slug}', [ToolController::class, 'show'])
    ->where('slug', '[a-z0-9-]+')
    ->name('tools.show');

Route::get('/sitemap.xml', [ToolController::class, 'sitemap'])->name('sitemap');
