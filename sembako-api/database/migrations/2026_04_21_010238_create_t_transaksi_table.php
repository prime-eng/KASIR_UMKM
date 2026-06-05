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
        Schema::create('t_transaksi', function (Blueprint $table) {
        $table->id();
        $table->string('id_transaksi', 20)->unique();
        $table->dateTime('tanggal_transaksi');
        $table->decimal('total_harga', 15, 2);
        $table->decimal('bayar', 15, 2);
        $table->decimal('kembali', 15, 2);
        $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('t_transaksi');
    }
};
