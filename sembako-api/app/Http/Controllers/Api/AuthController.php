<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    /**
     * Tampilkan semua daftar pengguna (Untuk dashboard Admin)
     */
    public function index()
    {
        try {
            $users = User::select('id_user', 'nama', 'username', 'role')->get();
            return response()->json($users, 200);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * REGISTRASI: Admin menambahkan pengguna baru (Admin/Kasir)
     */
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nama' => 'required|string|max:255',
            'password' => 'required|string|min:8',
            'role' => 'required|in:admin,kasir', 
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            return DB::transaction(function () use ($request) {
                $role = $request->role;

                // 1. Generate Inisial (Contoh: Prima Erdam -> PE)
                $words = explode(" ", $request->nama);
                $inisialNama = "";
                foreach ($words as $w) {
                    if (!empty($w)) {
                        $inisialNama .= strtoupper($w[0]);
                    }
                }
                $inisialNama = substr($inisialNama, 0, 3); // Maks 3 huruf

                // 2. Setup Komponen ID (Prefix ARF + Kode Role + Tahun)
                $roleCode = ($role === 'admin') ? 'ADM' : 'KSR';
                $year = date('y');
                $prefixID = "ARF" . $roleCode . $year;

                // 3. Cari urutan terakhir berdasarkan prefix
                $lastUser = User::where('id_user', 'LIKE', $prefixID . "%")
                    ->orderBy('id_user', 'desc')
                    ->first();

                if ($lastUser) {
                    $lastNum = (int)substr($lastUser->id_user, -3);
                    $newNum = $lastNum + 1;
                } else {
                    $newNum = 1;
                }
                
                $urutan = str_pad($newNum, 3, '0', STR_PAD_LEFT);
                
                // 4. Final Generate ID User & Username
                $newIdUser = $prefixID . $urutan; 
                $username = $inisialNama . $roleCode . $year . $urutan;

                // 5. Simpan ke Database
                // Hashing dilakukan 1x di sini. Model User tidak boleh nge-hash lagi.
                $user = User::create([
                    'id_user'  => $newIdUser,
                    'nama'     => $request->nama,
                    'username' => $username,
                    'password' => Hash::make($request->password), 
                    'role'     => $role,
                ]);

                return response()->json([
                    'success' => true,
                    'message' => 'Registrasi Berhasil!',
                    'username_anda' => $username, // Admin harus memberikan username ini ke user baru
                    'data' => [
                        'id_user' => $user->id_user,
                        'nama' => $user->nama,
                        'username' => $user->username,
                        'role' => $user->role
                    ]
                ], 201);
            });
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * RESET PASSWORD: Update password baru untuk role apapun
     */
    public function updatePassword(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'new_password' => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Mencari berdasarkan id_user (String)
            $user = User::where('id_user', $id)->first();
            
            if (!$user) {
                return response()->json(['success' => false, 'message' => 'User tidak ditemukan'], 404);
            }

            // Update dengan Hash baru (1x hash)
            $user->password = Hash::make($request->new_password);
            $user->save();

            return response()->json([
                'success' => true,
                'message' => "Password untuk akun {$user->nama} berhasil diperbarui!"
            ], 200);

        } catch (\Exception $e) {
            return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * LOGIN: Memeriksa Username, Password, dan Role
     */
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'username' => 'required|string',
            'password' => 'required|string',
            'role'     => 'required|in:admin,kasir',
        ]);

        if ($validator->fails()) {
            return response()->json(['success' => false, 'errors' => $validator->errors()], 422);
        }

        try {
            $username = trim($request->username);
            $password = $request->password;
            $roleSelected = $request->role;

            $user = User::where('username', $username)->first();

            // 1. Cek keberadaan User
            if (!$user) {
                return response()->json(['success' => false, 'message' => 'Username tidak ditemukan!'], 404);
            }

            // 2. Cek apakah Role yang dipilih di form sesuai dengan Role di database
            if ($user->role !== $roleSelected) {
                return response()->json([
                    'success' => false, 
                    'message' => "Akses Ditolak! Akun ini terdaftar sebagai " . strtoupper($user->role)
                ], 403);
            }

            // 3. Cek Password (Membandingkan input dengan hash di DB)
            if (!Hash::check($password, $user->password)) {
                return response()->json(['success' => false, 'message' => 'Password salah!'], 401);
            }

            // 4. Buat Token Akses (Sanctum)
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'success' => true,
                'message' => 'Login Berhasil. Selamat bekerja, ' . $user->nama,
                'token'   => $token,
                'user'    => [
                    'id_user'  => $user->id_user,
                    'nama'     => $user->nama,
                    'username' => $user->username,
                    'role'     => $user->role
                ]
            ], 200);

        } catch (\Exception $e) {
            return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * HAPUS PENGGUNA
     */
    public function destroy($id)
    {
        try {
            $user = User::where('id_user', $id)->first();
            
            if (!$user) {
                return response()->json(['success' => false, 'message' => 'User tidak ditemukan'], 404);
            }

            $user->delete();
            return response()->json([
                'success' => true,
                'message' => "Akun {$user->nama} berhasil dihapus dari sistem."
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * LOGOUT
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['success' => true, 'message' => 'Logout Berhasil'], 200);
    }
}