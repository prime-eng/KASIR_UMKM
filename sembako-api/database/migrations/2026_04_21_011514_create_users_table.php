<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('users', function (Blueprint $table) {
            // Gunakan string untuk id_user sebagai primary key
            $table->string('id_user')->primary(); 
            $table->string('nama');
            $table->string('username')->unique();
            $table->string('password'); // Default Laravel sudah cukup (255)
            $table->enum('role', ['admin', 'kasir']);
            $table->rememberToken();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('users');
    }
};