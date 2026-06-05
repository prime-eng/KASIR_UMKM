<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
    {
        // 1. Buat Akun Admin
        User::create([
            'name' => 'Admin Prima',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('password'), // Pass: password
            'role' => 'admin',
        ]);

        // 2. Buat Akun Kasir
        User::create([
            'name' => 'Kasir Toko',
            'email' => 'kasir@gmail.com',
            'password' => Hash::make('password'), // Pass: password
            'role' => 'kasir',
        ]);
    }
}