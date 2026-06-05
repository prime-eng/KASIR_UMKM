<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Hapus data lama biar tidak duplikat saat dijalankan ulang
        // User::truncate(); 

        // 1. Akun Admin
        User::create([
            'id_user'  => 'ADM001',
            'nama'     => 'Prima Admin',
            'username' => 'admin',
            'password' => 'admin123', // Akan di-hash otomatis jika pakai mutator di model
            'role'     => 'admin',
        ]);

        // 2. Akun Kasir
        User::create([
            'id_user'  => 'KSR001',
            'nama'     => 'Prima Kasir',
            'username' => 'kasir',
            'password' => 'kasir123',
            'role'     => 'kasir',
        ]);

        $this->command->info('Akun Berhasil Dibuat: admin/admin123 dan kasir/kasir123');
    }
}