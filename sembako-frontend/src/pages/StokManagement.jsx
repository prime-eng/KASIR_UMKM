import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    Package, 
    Plus, 
    Trash2, 
    AlertTriangle, 
    Search, 
    TrendingUp, 
    Layers,
    X
} from 'lucide-react';

const StokManagement = () => {
    const [produk, setProduk] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    
    const [formData, setFormData] = useState({ 
        id_produk: '', 
        nama_produk: '', 
        harga_beli: '',     
        harga_jual: '', 
        stok: '',
        stok_minimal: '0'   
    });
    
    const API_URL = 'http://localhost:8000/api/produk';

    const getAuthHeader = () => {
        const token = localStorage.getItem('token');
        return { 
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        };
    };

    const fetchStok = async () => {
        setLoading(true);
        try {
            const res = await axios.get(API_URL, { headers: getAuthHeader() });
            const dataProduk = Array.isArray(res.data) ? res.data : (res.data.data || []);
            setProduk(dataProduk);
        } catch (err) { 
            console.error("Gagal ambil data:", err); 
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchStok(); }, []);

    const openModal = () => {
        setFormData({ 
            id_produk: '', 
            nama_produk: '', 
            harga_beli: '', 
            harga_jual: '', 
            stok: '', 
            stok_minimal: '0' 
        });
        setIsModalOpen(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'id_produk') {
            setFormData({ ...formData, [name]: value.toUpperCase().replace(/\s/g, '') });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleDelete = async (id_produk) => {
        if (window.confirm(`Yakin ingin menghapus produk ${id_produk}?`)) {
            try {
                await axios.delete(`${API_URL}/${id_produk}`, { headers: getAuthHeader() });
                fetchStok();
            } catch (err) { 
                const msg = err.response?.data?.message || "Gagal menghapus data.";
                alert(msg); 
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                id_produk: formData.id_produk,
                nama_produk: formData.nama_produk,
                harga_beli: Number(formData.harga_beli),
                harga_jual: Number(formData.harga_jual),
                stok: Number(formData.stok),
                stok_minimal: Number(formData.stok_minimal)
            };

            await axios.post(API_URL, payload, { headers: getAuthHeader() });
            setIsModalOpen(false);
            fetchStok(); 
        } catch (err) { 
            if (err.response && err.response.status === 422) {
                const validationErrors = err.response.data.errors;
                const errorMessages = Object.values(validationErrors).flat().join("\n");
                alert("Gagal Simpan (Validasi):\n" + errorMessages);
            } else {
                alert(err.response?.data?.message || "Terjadi kesalahan pada koneksi server.");
            }
        }
    };

    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(Number(angka) || 0);
    };

    // Filter produk berdasarkan pencarian
    const filteredProduk = produk.filter(p => 
        p.nama_produk.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.id_produk.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Hitung Stat Sederhana
    const totalBarang = produk.length;
    const stokMenipis = produk.filter(p => p.stok <= p.stok_minimal).length;

    return (
        <div className="space-y-8">
            {/* HEADER SECTION */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Inventaris Barang</h1>
                    <p className="text-slate-500 font-medium">Kelola stok produk dan pantau ketersediaan barang.</p>
                </div>
                <button 
                    onClick={openModal}
                    className="btn-pro bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200 shadow-xl"
                >
                    <Plus size={20} strokeWidth={3} />
                    Tambah / Restok Barang
                </button>
            </div>

            {/* STATS CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card-pro p-6 flex items-center gap-5">
                    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                        <Layers size={28} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Total Produk</p>
                        <h3 className="text-2xl font-black text-slate-900">{totalBarang} <span className="text-sm font-medium text-slate-400">Item</span></h3>
                    </div>
                </div>

                <div className="card-pro p-6 flex items-center gap-5">
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                        <TrendingUp size={28} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Kondisi Stok</p>
                        <h3 className="text-2xl font-black text-emerald-600">Optimal</h3>
                    </div>
                </div>

                <div className="card-pro p-6 flex items-center gap-5 border-l-4 border-l-rose-500">
                    <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                        <AlertTriangle size={28} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Stok Menipis</p>
                        <h3 className="text-2xl font-black text-rose-600">{stokMenipis} <span className="text-sm font-medium text-slate-400">Perlu Restok</span></h3>
                    </div>
                </div>
            </div>

            {/* TABLE SECTION */}
            <div className="card-pro overflow-hidden bg-white">
                <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50/30">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Cari ID atau nama produk..." 
                            className="input-pro pl-10 bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="text-sm text-slate-500 font-medium italic text-center md:text-right">
                        Menampilkan {filteredProduk.length} dari {totalBarang} produk
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left table-pro">
                        <thead>
                            <tr>
                                <th>Info Produk</th>
                                <th className="text-right">Harga Beli</th>
                                <th className="text-right">Harga Jual</th>
                                <th className="text-center">Stok</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr><td colSpan="5" className="px-6 py-20 text-center text-slate-400 font-medium">Memproses data...</td></tr>
                            ) : filteredProduk.length > 0 ? filteredProduk.map((item) => (
                                <tr key={item.id_produk} className="hover:bg-slate-50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-900 leading-tight">{item.nama_produk}</div>
                                        <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mt-1 px-2 py-0.5 bg-indigo-50 inline-block rounded-md">
                                            {item.id_produk}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right font-medium text-slate-500">
                                        {formatRupiah(item.harga_beli)}
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-900">
                                        {formatRupiah(item.harga_jual)}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black tracking-wide ${
                                            item.stok <= item.stok_minimal 
                                            ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200 animate-pulse' 
                                            : 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200'
                                        }`}>
                                            {item.stok <= item.stok_minimal && <AlertTriangle size={12} />}
                                            {item.stok} UNIT
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button 
                                            onClick={() => handleDelete(item.id_produk)} 
                                            className="text-slate-300 hover:text-rose-600 p-2 rounded-xl hover:bg-rose-50 transition-all duration-200"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="5" className="px-6 py-20 text-center text-slate-400 italic">Produk tidak ditemukan...</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL INPUT (CLEAN VERSION) */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold">Input Data Produk</h2>
                                <p className="text-slate-400 text-xs mt-1">Gunakan ID lama untuk restok, ID baru untuk produk baru.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">ID Produk</label>
                                    <input name="id_produk" type="text" placeholder="MISAL: IDM2026" value={formData.id_produk} onChange={handleChange} className="input-pro font-mono uppercase" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Nama Produk</label>
                                    <input name="nama_produk" type="text" placeholder="Indomie Goreng" value={formData.nama_produk} onChange={handleChange} className="input-pro" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Harga Beli (Rp)</label>
                                    <input name="harga_beli" type="number" value={formData.harga_beli} onChange={handleChange} className="input-pro font-bold" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Harga Jual (Rp)</label>
                                    <input name="harga_jual" type="number" value={formData.harga_jual} onChange={handleChange} className="input-pro font-bold text-indigo-600" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Jumlah Stok</label>
                                    <input name="stok" type="number" value={formData.stok} onChange={handleChange} className="input-pro" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Stok Minimal</label>
                                    <input name="stok_minimal" type="number" value={formData.stok_minimal} onChange={handleChange} className="input-pro" required />
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-6 py-3 border border-slate-200 text-slate-500 rounded-2xl font-bold hover:bg-slate-50 transition-all">Batal</button>
                                <button type="submit" className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95">Simpan Data</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StokManagement;