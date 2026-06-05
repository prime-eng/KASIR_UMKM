<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $nama = 'Ari Rizal Firmansyah';
        
        // Mengambil 2 huruf pertama dari nama dan jadikan kapital (Inisial)
        // Jika nama 'Admin Utama', maka inisial = 'AD' (atau 'AU' jika ambil tiap kata)
        // Kita gunakan 2 huruf pertama dari kata pertama agar konsisten
        $inisial = strtoupper(substr($nama, 0, 2)); 
        
        $role = 'admin';
        $roleCode = 'ADM'; // Kode untuk Admin
        $tahun = '26';     // Tahun 2026
        $noUrut = '001';   // Urutan pertama
        
        // Hasil format: AUADM26001
        $idUser = $inisial . $roleCode . $tahun . $noUrut;

        DB::table('users')->updateOrInsert(
            ['username' => $idUser], // Gunakan ID sebagai username agar unik
            [
                'id_user'    => $idUser,
                'nama'       => $nama,
                'username'   => $idUser, 
                'password'   => Hash::make('admin123'), // Password default
                'role'       => $role,
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );
    }
}