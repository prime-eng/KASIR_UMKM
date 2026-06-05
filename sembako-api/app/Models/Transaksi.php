<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaksi extends Model
{
    protected $table = 't_transaksi';
    protected $primaryKey = 'id_transaksi';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    // MASUKKAN DI SINI
    protected $casts = [
        'total_harga' => 'integer',
        'tanggal_transaksi' => 'datetime',
    ];

    protected $fillable = [
        'id_transaksi',
        'total_harga',
        'bayar',
        'kembali',
        'tanggal_transaksi'
    ];
}