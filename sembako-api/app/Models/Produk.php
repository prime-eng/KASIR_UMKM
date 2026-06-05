<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produk extends Model
{
    use HasFactory;

    // Nama tabel di database
    protected $table = 't_produk'; 

    // Primary Key kustom (bukan 'id')
    protected $primaryKey = 'id_produk';

    // Karena id_produk lo string (IDM2026004), matikan auto-increment
    public $incrementing = false; 

    // Tipe data Primary Key
    protected $keyType = 'string';

    // Kolom yang boleh diisi secara massal (Mass Assignment)
    protected $fillable = [
        'id_produk', 
        'nama_produk', 
        'harga_beli', 
        'harga_jual', 
        'stok', 
        'stok_minimal'
    ];

    /**
     * Opsional: Casting tipe data agar saat perhitungan omset di Controller
     * hasilnya akurat (angka tidak dianggap string).
     */
    protected $casts = [
        'harga_beli' => 'integer',
        'harga_jual' => 'integer',
        'stok' => 'integer',
        'stok_minimal' => 'integer',
    ];
}