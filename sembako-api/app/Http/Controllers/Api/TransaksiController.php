<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Transaksi;
use App\Models\DetailTransaksi;
use App\Models\Produk;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class TransaksiController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validasi input dari React
        $request->validate([
            'total_harga' => 'required|numeric',
            'bayar'       => 'required|numeric',
            'kembalian'   => 'required|numeric', 
            'items'       => 'required|array',
        ]);

        try {
            return DB::transaction(function () use ($request) {
                
                // --- LOGIKA GENERATE ID TRX DENGAN RESET HARIAN ---
                
                $prefix = "TRX";
                $datePart = date('ymd'); 
                $searchPrefix = $prefix . $datePart;

                // Cari transaksi terakhir yang ID-nya mirip dengan TRX240426...
                $lastTransaction = Transaksi::where('id_transaksi', 'LIKE', $searchPrefix . '%')
    ->orderBy('id_transaksi', 'desc')
    ->first();

if (!$lastTransaction) {
    $urutan = "001";
} else {
    // AMBIL 3 DIGIT TERAKHIR DARI id_transaksi (bukan id_user atau yang lain)
    $lastId = $lastTransaction->id_transaksi; // Contoh: TRX260423001
    $lastNumber = (int) substr($lastId, -3);   // Mengambil "001" lalu jadi int 1
    $nextNumber = $lastNumber + 1;
    $urutan = str_pad($nextNumber, 3, '0', STR_PAD_LEFT);
}

$idBaru = $prefix . $datePart . $urutan;

                // --- SIMPAN DATA KE DATABASE ---

                // 2. Simpan Header ke tabel transaksi
                $transaksi = Transaksi::create([
                    'id_transaksi'      => $idBaru,
                    'total_harga'       => $request->total_harga,
                    'bayar'             => $request->bayar,
                    'kembali'           => $request->kembalian,
                    'tanggal_transaksi' => now(),
                    // Pastikan lo simpan siapa kasirnya (jika ada kolom id_user)
                    // 'id_user'        => Auth::id() 
                ]);

                // 3. Loop barang yang dibeli (items)
                foreach ($request->items as $item) {
                    DetailTransaksi::create([
                        'id_transaksi' => $idBaru,
                        'id_produk'    => $item['id_produk'],
                        'qty'          => $item['qty'],
                        'harga_jual'   => $item['harga'], 
                        'subtotal'     => $item['qty'] * $item['harga'],
                    ]);

                    // 4. Potong Stok & Validasi
                    $produk = Produk::where('id_produk', $item['id_produk'])->first();
                    
                    if (!$produk) {
                        throw new \Exception("Produk ID {$item['id_produk']} tidak ditemukan!");
                    }

                    if ($produk->stok < $item['qty']) {
                        throw new \Exception("Stok {$produk->nama_produk} tidak cukup!");
                    }

                    $produk->decrement('stok', $item['qty']);
                }

                // 5. Kembalikan data lengkap untuk kebutuhan STRUK di React
                return response()->json([
                    'success' => true,
                    'message' => 'Transaksi Berhasil!',
                    'data'    => [
                        'id_transaksi' => $idBaru,
                        'total_harga'  => $request->total_harga,
                        'bayar'        => $request->bayar,
                        'kembalian'    => $request->kembalian,
                        'waktu'        => now()->format('d/m/Y H:i'),
                        'items'        => $request->items, // Data item untuk dicetak di struk
                        'nama_kasir'   => Auth::user()->nama ?? 'Kasir'
                    ]
                ], 201);
            });
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal: ' . $e->getMessage()
            ], 500);
        }
    }
}