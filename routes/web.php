<?php

use App\Http\Controllers\JamController;
use App\Http\Controllers\LayananController;
use App\Http\Controllers\MetodeBayarController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PenggunaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransaksiController;
use App\Models\Layanan;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $layanan = Layanan::all();
    return Inertia::render('Landing/Landing', ['layanan'=>$layanan]);
})->name('landing');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::resource('layanan', LayananController::class);

    Route::resource('pengguna', PenggunaController::class);

    Route::resource('metode-bayar', MetodeBayarController::class);

    Route::resource('order', OrderController::class);
    Route::get('/order-list', [OrderController::class, 'userIndex'])->name('order.user-index');
    Route::get('/order-all', [OrderController::class, 'adminIndex'])->name('order.admin-index');
    Route::get('/order-month', [OrderController::class, 'indexMonth'])->name('order.admin-month');
    Route::get('/order-cancel/{id}', [OrderController::class, 'addCancel'])->name('order.add-cancel');
    Route::get('/order-acc-cancel/{id}', [OrderController::class, 'accCancel'])->name('order.acc-cancel');


    Route::get('/order-today', [OrderController::class, 'todayIndex'])->name('order.today-index');
    Route::get('/order-today-cleaner', [OrderController::class, 'todayCleaner'])->name('order.cleaner-today');
    Route::get('/order-cleaner-list', [OrderController::class, 'cleanerIndex'])->name('order.cleaner-index');
    Route::get('/order-admin-show/{id}', [OrderController::class, 'adminShow'])->name('order.admin-show');
    Route::get('/order-finish/{id}', [OrderController::class, 'finishOrder'])->name('order.finish');

    Route::resource('transaksi', TransaksiController::class);

    Route::resource('jam', JamController::class);
    Route::get('/jam-enable/{id}', [JamController::class, 'enable'])->name('jam.enable');
    Route::get('/jam-disable/{id}', [JamController::class, 'disable'])->name('jam.disable');
});

require __DIR__.'/auth.php';
