<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LaporanController extends Controller
{
    /**
     * Mengambil Ringkasan Omset, Modal, dan Laba Bulanan
     */
    public function omsetLaba(Request $request)
    {
        // Bersihkan output buffer agar output JSON bersih
        while (ob_get_level() > 0) ob_end_clean();

        try {
            $bulan = $request->query('bulan', date('m'));
            $tahun = $request->query('tahun', date('Y'));

            // 1. Hitung Omset (Total Penjualan) dari tabel t_transaksi
            $omset = DB::table('t_transaksi')
                ->whereMonth('tanggal_transaksi', $bulan)
                ->whereYear('tanggal_transaksi', $tahun)
                ->sum('total_harga') ?? 0;

            // 2. Hitung Modal (HPP) dengan join ke tabel t_produk
            $totalModal = DB::table('t_transaksi_detail as td')
                ->join('t_transaksi as t', 'td.id_transaksi', '=', 't.id_transaksi')
                ->join('t_produk as tp', 'td.id_produk', '=', 'tp.id_produk')
                ->whereMonth('t.tanggal_transaksi', $bulan)
                ->whereYear('t.tanggal_transaksi', $tahun)
                ->select(DB::raw('SUM(td.qty * tp.harga_beli) as total_hpp'))
                ->first()->total_hpp ?? 0;

            // 3. Hitung Laba
            $labaBersih = $omset - $totalModal;

            // 4. Data untuk List Rincian Harian
            $grafik = DB::table('t_transaksi')
                ->select(
                    DB::raw('DATE(tanggal_transaksi) as tanggal'), 
                    DB::raw('SUM(total_harga) as total')
                )
                ->whereMonth('tanggal_transaksi', $bulan)
                ->whereYear('tanggal_transaksi', $tahun)
                ->groupBy('tanggal')
                ->orderBy('tanggal', 'ASC')
                ->get();

            return response()->json([
                'status' => 'success',
                'data' => [
                    'total_omset' => (int)$omset,
                    'total_modal' => (int)$totalModal,
                    'laba_bersih' => (int)$labaBersih,
                    'grafik' => $grafik
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Error di Database: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * FUNGSI BARU: Mengambil detail barang per tanggal klik
     */
    public function detailHarian(Request $request)
    {
        while (ob_get_level() > 0) ob_end_clean();

        try {
            $tanggal = $request->query('tanggal');

            if (!$tanggal) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Parameter tanggal wajib diisi.'
                ], 400);
            }

            // Ambil rincian barang berdasarkan tanggal transaksi
            // Kita join t_transaksi_detail -> t_transaksi -> t_produk
            $details = DB::table('t_transaksi_detail as td')
                ->join('t_transaksi as t', 'td.id_transaksi', '=', 't.id_transaksi')
                ->join('t_produk as tp', 'td.id_produk', '=', 'tp.id_produk')
                ->whereDate('t.tanggal_transaksi', $tanggal)
                ->select(
                    'tp.nama_produk', 
                    'td.qty', 
                    'td.harga_jual', // Sesuai kolom nomor 5 di screenshot database lo
                    'td.subtotal'// Menggunakan harga saat transaksi terjadi
                )
                ->get();

            return response()->json([
                'status' => 'success',
                'data' => $details
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal mengambil detail: ' . $e->getMessage()
            ], 500);
        }
    }
}