<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Produk; 
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class ProdukController extends Controller
{
    /**
     * 1. Menampilkan Semua Produk
     */
    public function index()
    {
        try {
            $produk = Produk::all();
            return response()->json($produk, 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data produk',
                'error'   => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 2. Fungsi Simpan (Smart Store: Tambah Baru atau Restok Otomatis)
     * Digunakan agar satu form bisa menangani ID baru maupun ID lama.
     */
    public function store(Request $request)
    {
        // Validasi input wajib untuk perhitungan laporan omset
        $validator = Validator::make($request->all(), [
            'id_produk'    => 'required', 
            'nama_produk'  => 'required', 
            'harga_beli'   => 'required|numeric',
            'harga_jual'   => 'required|numeric',
            'stok'         => 'required|integer',
            'stok_minimal' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi Gagal',
                'errors'  => $validator->errors()
            ], 422);
        }

        try {
            // CEK: Apakah ID Produk sudah ada di database?
            $produk = Produk::where('id_produk', $request->id_produk)->first();

            if ($produk) {
                // SKENARIO: RESTOK OTOMATIS (ID ditemukan)
                $stokLama = $produk->stok;
                $jumlahBaru = (int)$request->stok;
                
                $produk->update([
                    'nama_produk'  => $request->nama_produk,
                    'harga_beli'   => $request->harga_beli, // Update harga beli terbaru
                    'harga_jual'   => $request->harga_jual, // Update harga jual terbaru
                    'stok'         => $stokLama + $jumlahBaru, // Penjumlahan stok
                    'stok_minimal' => $request->stok_minimal,
                ]);

                return response()->json([
                    'success' => true,
                    'message' => "Produk {$produk->nama_produk} berhasil di-restok. Stok sekarang: " . ($stokLama + $jumlahBaru),
                    'data'    => $produk
                ], 200);

            } else {
                // SKENARIO: TAMBAH PRODUK BARU (ID tidak ditemukan)
                $produkBaru = Produk::create([
                    'id_produk'    => $request->id_produk,
                    'nama_produk'  => $request->nama_produk,
                    'harga_beli'   => $request->harga_beli,
                    'harga_jual'   => $request->harga_jual,
                    'stok'         => $request->stok,
                    'stok_minimal' => $request->stok_minimal,
                ]);

                return response()->json([
                    'success' => true,
                    'message' => 'Produk baru berhasil ditambahkan',
                    'data'    => $produkBaru
                ], 201);
            }

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal memproses data produk',
                'error'   => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 3. Fungsi Laporan Ringkas (Untuk Omset & Modal)
     */
    public function getSummary()
    {
        try {
            $produk = Produk::all();
            
            // Hitung total modal: harga_beli * stok
            $totalModal = $produk->sum(function($item) {
                return $item->harga_beli * $item->stok;
            });

            // Hitung potensi omset: harga_jual * stok
            $potensiOmset = $produk->sum(function($item) {
                return $item->harga_jual * $item->stok;
            });

            return response()->json([
                'success' => true,
                'summary' => [
                    'total_produk'   => $produk->count(),
                    'total_stok'     => $produk->sum('stok'),
                    'total_modal'    => $totalModal,
                    'potensi_omset'  => $potensiOmset,
                    'potensi_profit' => $potensiOmset - $totalModal
                ]
            ], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * 4. Menghapus Satu Produk
     */
    public function destroy($id)
    {
        try {
            $produk = Produk::where('id_produk', $id)->first();
            if (!$produk) {
                return response()->json(['message' => 'Produk tidak ditemukan'], 404);
            }
            $produk->delete();
            return response()->json(['message' => 'Produk berhasil dihapus'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * 5. RESET TABEL (Kosongkan Semua Produk)
     */
    public function deleteAll()
    {
        try {
            DB::table('t_produk')->truncate();
            return response()->json([
                'success' => true,
                'message' => 'Semua data produk telah dihapus. Tabel sekarang kosong.'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengosongkan tabel',
                'error'   => $e->getMessage()
            ], 500);
        }
    }
}