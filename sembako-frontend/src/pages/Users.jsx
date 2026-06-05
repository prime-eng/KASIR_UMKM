import React, { useState } from 'react';
import axios from 'axios';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const Users = () => {
    const [formData, setFormData] = useState({
        nama: '',
        password: '',
        role: 'kasir' // Default tetap kasir
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: '', type: '' });

        const token = localStorage.getItem('token');
        
        try {
            // Pastikan endpoint ini di Laravel bisa menerima role admin juga
            const response = await axios.post('http://localhost:8000/api/auth/register-kasir', formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json'
                }
            });

            const generatedUsername = response.data.username_anda;

            setMessage({ 
                text: `Berhasil! Akun ${formData.role.toUpperCase()} dibuat. Username: ${generatedUsername}`, 
                type: 'success' 
            });

            // Reset form ke default
            setFormData({ nama: '', password: '', role: 'kasir' });
            setShowPassword(false);
            
        } catch (err) {
            console.error(err);
            let errorMsg = 'Gagal mendaftarkan pengguna baru.';
            
            if (err.response && err.response.status === 422) {
                const errors = err.response.data;
                errorMsg = Object.values(errors)[0][0];
            } else if (err.response?.data?.message) {
                errorMsg = err.response.data.message;
            }

            setMessage({ text: errorMsg, type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-lg">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Manajemen Pengguna</h1>
                <p className="text-sm text-gray-500">Daftarkan Admin atau Kasir baru ke dalam sistem.</p>
            </div>
            
            {message.text && (
                <div className={`mb-4 p-4 rounded-xl font-semibold border shadow-sm ${
                    message.type === 'success' 
                    ? 'bg-green-50 text-green-700 border-green-200' 
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}>
                    {message.type === 'success' ? '✅ ' : '❌ '}
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 shadow-lg rounded-2xl border border-gray-100">
                
                {/* Pilihan Role */}
                <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
                        Pilih Role Pengguna
                    </label>
                    <select 
                        className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 transition-all cursor-pointer"
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                    >
                        <option value="kasir">Kasir (Staff Toko)</option>
                        <option value="admin">Admin (Staff Admin)</option>
                    </select>
                </div>

                {/* Nama Lengkap */}
                <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
                        Nama Lengkap
                    </label>
                    <input 
                        type="text" 
                        placeholder="Masukkan nama asli"
                        className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 transition-all"
                        value={formData.nama}
                        onChange={(e) => setFormData({...formData, nama: e.target.value})}
                        required 
                    />
                </div>

                {/* Password dengan Hide/Show */}
                <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
                        Password Akses
                    </label>
                    <div className="relative">
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="Minimal 8 karakter"
                            className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 transition-all pr-12"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            required 
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                        >
                            {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                        </button>
                    </div>
                </div>

                {/* Badge Info */}
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-[11px] text-blue-600 leading-relaxed italic font-medium">
                        * Role <strong>Admin</strong> memiliki akses ke laporan keuangan.
                        <br />
                        * Role <strong>Kasir</strong> hanya memiliki akses ke transaksi penjualan.
                    </p>
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all active:scale-[0.98] ${
                        loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                    {loading ? 'Memproses...' : `Daftarkan ${formData.role === 'admin' ? 'Admin' : 'Kasir'} Baru`}
                </button>
            </form>
        </div>
    );
};

export default Users;