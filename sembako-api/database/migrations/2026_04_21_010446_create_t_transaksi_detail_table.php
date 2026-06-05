<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('t_transaksi_detail', function (Blueprint $table) {
            $table->id(); // Ini sebagai id_detail (Primary Key)
            
            // Foreign Key ke tabel t_transaksi
            $table->foreignId('id_transaksi')->constrained('t_transaksi')->onDelete('cascade');
            
            // Foreign Key ke tabel t_produk
            $table->foreignId('id_produk')->constrained('t_produk')->onDelete('cascade');
            
            $table->integer('qty');
            $table->decimal('harga_jual', 15, 2); // Menggunakan decimal untuk akurasi uang
            $table->decimal('subtotal', 15, 2);
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('t_transaksi_detail');
    }
};
