<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function getStats()
    {
        // Bersihkan output buffer supaya tidak ada 'new line' yang nyelip
        while (ob_get_level() > 0) {
            ob_end_clean();
        }

        try {
            $today = Carbon::today()->toDateString();

            // Query menggunakan DB Builder agar lebih aman
            $pendapatan = DB::table('t_transaksi')
                ->whereDate('tanggal_transaksi', $today)
                ->sum('total_harga') ?? 0;

            $totalTransaksi = DB::table('t_transaksi')
                ->whereDate('tanggal_transaksi', $today)
                ->count() ?? 0;

            $barangKeluar = DB::table('t_transaksi_detail')
                ->join('t_transaksi', 't_transaksi_detail.id_transaksi', '=', 't_transaksi.id_transaksi')
                ->whereDate('t_transaksi.tanggal_transaksi', $today)
                ->sum('qty') ?? 0;

            return response()->json([
                'pendapatan' => (int)$pendapatan,
                'transaksi' => (int)$totalTransaksi,
                'barangKeluar' => (int)$barangKeluar,
                'status' => 'success'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Database Error',
                'message' => $e->getMessage()
            ], 500);
        }
    }
}