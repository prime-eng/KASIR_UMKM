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
        Schema::create('t_log_stok', function (Blueprint $table) {
           $table->id(); // Ini sebagai id_log (Primary Key)
            
            // Menghubungkan ke tabel t_produk
            $table->foreignId('id_produk')->constrained('t_produk')->onDelete('cascade');
            
            // Tipe: biasanya diisi 'masuk' atau 'keluar'
            $table->string('tipe'); 
            
            $table->integer('jumlah');
            
            // Tanggal log terjadi
            $table->dateTime('tanggal');
            
            $table->timestamps(); 
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('t_log_stok');
    }
};
