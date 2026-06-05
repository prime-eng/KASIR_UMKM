<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AdminController extends Controller
{
    /**
     * Mengambil data statistik ringkasan untuk Dashboard
     */
    public function getStats()
    {
        try {
            // 1. Hitung Pendapatan Hari Ini
            $pendapatan = DB::table('t_transaksi')
                ->whereDate('created_at', Carbon::today())
                ->sum('total_harga');

            // 2. Hitung Total Transaksi Hari Ini
            $transaksi = DB::table('t_transaksi')
                ->whereDate('created_at', Carbon::today())
                ->count();

            // 3. Hitung Barang Keluar Hari Ini (Asumsi ada tabel t_detail_transaksi)
            // Jika lo belum ada tabel detail, ganti query ini sesuai struktur lo
            $barangKeluar = DB::table('t_detail_transaksi')
                ->whereDate('created_at', Carbon::today())
                ->sum('jumlah');

            return response()->json([
                'pendapatan' => (int)$pendapatan,
                'transaksi' => (int)$transaksi,
                'barangKeluar' => (int)$barangKeluar,
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal mengambil data statistik',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Mengambil data untuk Grafik Penjualan (7 Hari Terakhir)
     */
    public function getSalesChart()
    {
        try {
            // Mengambil data 7 hari terakhir termasuk hari ini
            $data = DB::table('t_transaksi')
                ->select(
                    DB::raw('DATE(created_at) as date'),
                    DB::raw('SUM(total_harga) as total')
                )
                ->where('created_at', '>=', Carbon::now()->subDays(6))
                ->groupBy('date')
                ->orderBy('date', 'ASC')
                ->get();

            // Format data agar tanggalnya rapi (opsional)
            $formattedData = $data->map(function ($item) {
                return [
                    'date' => Carbon::parse($item->date)->format('d M'),
                    'total' => (int)$item->total
                ];
            });

            return response()->json($formattedData, 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal mengambil data grafik',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}