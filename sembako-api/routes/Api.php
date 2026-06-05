<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Import Controller dengan Namespace yang Benar
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProdukController;
use App\Http\Controllers\Api\TransaksiController;
use App\Http\Controllers\Api\LaporanController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\AdminController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// --- PUBLIC ROUTES ---
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
});

// --- PROTECTED ROUTES (Wajib Login via Sanctum) ---
Route::middleware('auth:sanctum')->group(function () {
    
    // Auth Management
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user-profile', function (Request $request) {
        return response()->json($request->user());
    });

    // Produk (Read-only - Bisa diakses Kasir & Admin)
    Route::get('/produk', [ProdukController::class, 'index']); 
    Route::get('/produk/{id_produk}', [ProdukController::class, 'show']);

    // Transaksi (Fitur Utama Kasir Prima)
    Route::post('/transaksi', [TransaksiController::class, 'store']);
    Route::get('/transaksi', [TransaksiController::class, 'index']);

    // --- ADMIN ONLY ROUTES (Pake Middleware Role) ---
    Route::middleware('role:admin')->group(function () {
        
        // --- MANAJEMEN PENGGUNA (FITUR BARU) ---
        Route::get('/users', [AuthController::class, 'index']); // Ambil semua akun
        Route::post('/auth/register-kasir', [AuthController::class, 'register']); // Daftarkan Kasir/Admin baru
        Route::put('/users/{id}/reset-password', [AuthController::class, 'updatePassword']); // Reset password legal
        Route::delete('/users/{id}', [AuthController::class, 'destroy']); // Hapus akun tidak aktif

        // Produk CRUD & Restock
        Route::post('/produk', [ProdukController::class, 'store']);
        Route::post('/produk/restock', [ProdukController::class, 'restock']);
        Route::put('/produk/{id_produk}', [ProdukController::class, 'update']);
        Route::delete('/produk/{id_produk}', [ProdukController::class, 'destroy']);
        Route::get('/stok/log', [ProdukController::class, 'stokLog']);
        
        // Laporan Keuangan
        Route::get('/laporan/harian', [LaporanController::class, 'harian']);
        Route::get('/laporan/omset-laba', [LaporanController::class, 'omsetLaba']);
        Route::get('/laporan/detail-harian', [LaporanController::class, 'detailHarian']);

        // Dashboard Stats
        Route::prefix('admin')->group(function () {
            Route::get('/stats', [DashboardController::class, 'getStats']);
            Route::get('/sales-chart', [AdminController::class, 'getSalesChart']);
        });
    });
});