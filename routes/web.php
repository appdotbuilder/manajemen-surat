<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SuratKeluarController;
use App\Http\Controllers\SuratMasukController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Surat Masuk routes
    Route::resource('surat-masuk', SuratMasukController::class);
    
    // Surat Keluar routes
    Route::resource('surat-keluar', SuratKeluarController::class);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
