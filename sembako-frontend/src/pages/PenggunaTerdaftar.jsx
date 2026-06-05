import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
    FiTrash2, 
    FiRefreshCw, 
    FiUser, 
    FiShield, 
    FiX, 
    FiLock, 
    FiAlertCircle 
} from 'react-icons/fi';

const PenggunaTerdaftar = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ text: '', type: '' });

    // State untuk Modal Reset Password
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [newPassword, setNewPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const token = localStorage.getItem('token');

    // 1. Ambil Data dari Backend
    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:8000/api/users', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(res.data);
        } catch (err) {
            console.error("Gagal mengambil data user", err);
            setMessage({ text: 'Gagal mengambil daftar pengguna', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // 2. Fungsi Buka Modal Reset
    const openResetModal = (user) => {
        setSelectedUser(user);
        setNewPassword(''); // Kosongkan input setiap kali buka modal
        setShowModal(true);
    };

    // 3. Fungsi Submit Reset Password ke Laravel
    const handleResetSubmit = async (e) => {
        e.preventDefault();
        
        if (newPassword.length < 8) {
            alert("⚠️ Password baru minimal harus 8 karakter!");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await axios.put(
                `http://localhost:8000/api/users/${selectedUser.id_user}/reset-password`, 
                { new_password: newPassword },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data.success) {
                setMessage({ 
                    text: `✅ Password untuk ${selectedUser.nama} berhasil diperbarui!`, 
                    type: 'success' 
                });
                setShowModal(false);
                // Auto hide message setelah 5 detik
                setTimeout(() => setMessage({ text: '', type: '' }), 5000);
            }
        } catch (err) {
            alert("❌ Gagal mereset password. Pastikan koneksi server aman.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // 4. Fungsi Hapus Pengguna
    const handleDeleteUser = async (id, nama) => {
        if (window.confirm(`Hapus ${nama}? Akun ini akan dihapus permanen dari sistem.`)) {
            try {
                await axios.delete(`http://localhost:8000/api/users/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setMessage({ text: `Akun ${nama} berhasil dihapus`, type: 'success' });
                fetchUsers(); 
            } catch (err) {
                const errMsg = err.response?.data?.message || "Gagal menghapus pengguna";
                alert(errMsg);
            }
        }
    };

    const admins = users.filter(u => u.role === 'admin');
    const kasirs = users.filter(u => u.role === 'kasir');

    const UserCard = ({ user, icon: Icon, colorClass }) => (
        <div className="flex items-center justify-between p-4 mb-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${colorClass}`}>
                    <Icon size={20} />
                </div>
                <div>
                    <p className="font-bold text-gray-800 leading-tight">{user.nama}</p>
                    <p className="text-xs text-gray-500 font-mono">ID: {user.id_user}</p>
                    <p className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full inline-block mt-1">
                        @{user.username}
                    </p>
                </div>
            </div>
            <div className="flex gap-2">
                <button 
                    onClick={() => openResetModal(user)}
                    className="p-2 text-orange-600 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors"
                    title="Reset Password"
                >
                    <FiRefreshCw size={18} />
                </button>
                <button 
                    onClick={() => handleDeleteUser(user.id_user, user.nama)}
                    className="p-2 text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                    title="Hapus Akun"
                >
                    <FiTrash2 size={18} />
                </button>
            </div>
        </div>
    );

    if (loading) return <div className="p-10 text-center font-medium text-gray-500">Memuat data pengguna...</div>;

    return (
        <div className="p-8 max-w-6xl mx-auto relative">
            <header className="mb-8">
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Pengguna Terdaftar</h1>
                <p className="text-gray-500 text-sm">Manajemen akses akun untuk Admin dan Kasir.</p>
            </header>

            {message.text && (
                <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 animate-in slide-in-from-top-4 duration-300 ${
                    message.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'
                }`}>
                    <FiAlertCircle />
                    <span className="text-sm font-semibold">{message.text}</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <section>
                    <div className="flex items-center gap-2 mb-6 border-b-2 border-indigo-500 pb-2 w-fit">
                        <FiShield className="text-indigo-600" />
                        <h2 className="text-sm font-black text-gray-800 uppercase tracking-[0.2em]">Daftar Admin</h2>
                        <span className="ml-2 bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded text-[10px] font-bold">{admins.length}</span>
                    </div>
                    {admins.map(user => <UserCard key={user.id_user} user={user} icon={FiShield} colorClass="bg-indigo-50 text-indigo-600" />)}
                </section>

                <section>
                    <div className="flex items-center gap-2 mb-6 border-b-2 border-emerald-500 pb-2 w-fit">
                        <FiUser className="text-emerald-600" />
                        <h2 className="text-sm font-black text-gray-800 uppercase tracking-[0.2em]">Daftar Kasir</h2>
                        <span className="ml-2 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold">{kasirs.length}</span>
                    </div>
                    {kasirs.map(user => <UserCard key={user.id_user} user={user} icon={FiUser} colorClass="bg-emerald-50 text-emerald-600" />)}
                </section>
            </div>

            {/* --- MODAL POP-UP RESET PASSWORD (OPSI B) --- */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        {/* Header Modal */}
                        <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/20 p-2 rounded-lg">
                                    <FiLock size={20} />
                                </div>
                                <h3 className="font-bold text-lg">Reset Password</h3>
                            </div>
                            <button onClick={() => setShowModal(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                                <FiX size={24} />
                            </button>
                        </div>
                        
                        <form onSubmit={handleResetSubmit} className="p-8">
                            <div className="mb-6">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Akun Terpilih</label>
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 mt-1 flex items-center gap-4">
                                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                                        {selectedUser?.nama[0]}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-700 leading-none">{selectedUser?.nama}</p>
                                        <p className="text-[10px] text-slate-400 mt-1 font-mono">{selectedUser?.id_user}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-8">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Input Password Baru</label>
                                <input 
                                    type="text" 
                                    required
                                    autoFocus
                                    className="w-full p-4 bg-white border-2 border-slate-100 rounded-2xl mt-1 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 outline-none transition-all font-mono text-center text-lg tracking-widest"
                                    placeholder="••••••••"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                                <p className="text-[10px] text-orange-500 mt-3 flex items-center gap-1 font-medium italic">
                                    <FiAlertCircle /> Password lama akan langsung tidak berlaku.
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                                >
                                    BATAL
                                </button>
                                <button 
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all disabled:bg-slate-300"
                                >
                                    {isSubmitting ? 'MEMPROSES...' : 'SIMPAN PERUBAHAN'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PenggunaTerdaftar;