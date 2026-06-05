<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration // Menggunakan Anonymous Class agar otomatis sinkron dengan nama file
{
    public function up(): void
    {
        Schema::create('t_produk', function (Blueprint $table) {
            $table->id();
            $table->string('id_produk', 20)->unique();
            $table->string('nama_produk');
            $table->decimal('harga_beli', 15, 2);
            $table->decimal('harga_jual', 15, 2);
            $table->integer('stok')->default(0);
            $table->integer('stok_minimal')->default(5);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('t_produk');
    }
}; // Gunakan titik koma di sini karena ini adalah return object