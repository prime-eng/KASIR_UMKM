<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetailTransaksi extends Model
{
    protected $table = 't_transaksi_detail';
    public $timestamps = false;

    protected $fillable = [
        'id_transaksi',
        'id_produk', // Sekarang isinya 'MSK2026...'
        'qty',
        'harga_jual',
        'subtotal'
    ];

    // Relasi ke tabel Produk
    public function produk()
    {
        // Parameter: (Model, foreign_key_di_detail, owner_key_di_tabel_produk)
        return $this->belongsTo(Transaksi::class, 'id_transaksi', 'id_transaksi');
        return $this->belongsTo(Produk::class, 'id_produk', 'id_produk');
    }
}