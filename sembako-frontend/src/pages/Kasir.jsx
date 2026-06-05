import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    Search, 
    ShoppingCart, 
    RefreshCcw, 
    Trash2, 
    Plus, 
    Minus, 
    Wallet,
    X,
    Package
} from 'lucide-react';
import StrukModal from '../components/StrukModal';

const Kasir = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false); // Default false agar tidak flash loading di awal jika tidak perlu
    
    const [currentUser, setCurrentUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    
    const [showPayModal, setShowPayModal] = useState(false);
    const [amountPaid, setAmountPaid] = useState(0);

    const [showStruk, setShowStruk] = useState(false);
    const [lastTransaction, setLastTransaction] = useState(null);

    // Fungsi fetchProducts yang diperbarui untuk mendukung manual refresh
    const fetchProducts = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8000/api/produk', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = Array.isArray(response.data) ? response.data : (response.data.data || []);
            setProducts(data);
        } catch (error) {
            console.error("Gagal sinkronisasi produk:", error);
        } finally {
            // Memberikan sedikit delay agar animasi refresh terlihat halus
            setTimeout(() => setLoading(false), 500);
        }
    };

    useEffect(() => {
        fetchProducts();
        const interval = setInterval(fetchProducts, 30000);
        return () => clearInterval(interval);
    }, []);

    const addToCart = (product) => {
        const stokTersedia = parseInt(product.stok) || 0;
        if (stokTersedia <= 0) return alert(`Stok ${product.nama_produk} habis!`);

        const exist = cart.find((item) => item.id_produk === product.id_produk);
        if (exist) {
            if (exist.qty >= stokTersedia) return alert("Melebihi stok tersedia!");
            setCart(cart.map((item) => item.id_produk === product.id_produk ? { ...exist, qty: exist.qty + 1 } : item));
        } else {
            const hargaFixed = product.harga_jual || product.harga || 0;
            setCart([...cart, { ...product, harga: hargaFixed, qty: 1 }]);
        }
    };

    const removeFromCart = (id_produk) => {
        const exist = cart.find((item) => item.id_produk === id_produk);
        if (exist.qty === 1) {
            setCart(cart.filter((item) => item.id_produk !== id_produk));
        } else {
            setCart(cart.map((item) => item.id_produk === id_produk ? { ...exist, qty: exist.qty - 1 } : item));
        }
    };

    const deleteFromCart = (id_produk) => setCart(cart.filter((item) => item.id_produk !== id_produk));

    const filteredProducts = products.filter((p) => {
        const term = search.toLowerCase().trim();
        return (p.id_produk?.toLowerCase() || "").includes(term) || (p.nama_produk?.toLowerCase() || "").includes(term);
    });

    const totalPrice = cart.reduce((a, c) => a + (c.harga * c.qty), 0);
    const change = amountPaid - totalPrice;

    const handleCheckout = async () => {
        if (amountPaid < totalPrice) return alert("Uang bayar kurang!");

        try {
            const token = localStorage.getItem('token');
            const dataTransaksi = {
                total_harga: totalPrice,
                bayar: amountPaid,
                kembalian: change,
                items: cart.map(item => ({
                    id_produk: item.id_produk,
                    nama_produk: item.nama_produk,
                    qty: item.qty,
                    harga: item.harga
                }))
            };
            
            const response = await axios.post('http://localhost:8000/api/transaksi', dataTransaksi, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            setLastTransaction({
                ...dataTransaksi,
                id_transaksi: response.data.id_transaksi || `TRX-${Date.now()}`,
                nama_kasir: currentUser?.username || "KSR-UNKNOWN" 
            });

            setCart([]);
            setShowPayModal(false);
            setAmountPaid(0);
            fetchProducts();
            setShowStruk(true);
            
        } catch (error) {
            console.error("Error Transaksi:", error.response);
            alert("Gagal: " + (error.response?.data?.message || "Cek console browser"));
        }
    };

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="flex h-screen bg-slate-50 p-6 gap-6 font-sans relative overflow-hidden">
            
            {/* MODAL PEMBAYARAN */}
            {showPayModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
                    <div className="bg-white rounded-[2rem] p-10 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-black text-slate-900">Pembayaran</h3>
                            <button onClick={() => setShowPayModal(false)} className="text-slate-400 hover:text-slate-900 transition"><X /></button>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                                <p className="text-xs text-indigo-500 uppercase font-black tracking-widest mb-1">Total Tagihan</p>
                                <p className="text-4xl font-black text-indigo-600">{formatCurrency(totalPrice)}</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Uang Tunai</label>
                                    <span className="text-[10px] font-bold text-indigo-400 italic">Kasir: {currentUser?.username || 'N/A'}</span>
                                </div>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">Rp</span>
                                    <input 
                                        type="number" 
                                        className="w-full text-3xl font-black text-slate-900 bg-slate-50 border-2 border-slate-100 p-4 pl-12 rounded-2xl focus:border-indigo-500 focus:ring-0 outline-none transition"
                                        placeholder="0"
                                        autoFocus
                                        onChange={(e) => setAmountPaid(parseInt(e.target.value) || 0)}
                                    />
                                </div>
                            </div>

                            <div className={`p-4 rounded-2xl transition-colors ${change < 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                <p className="text-[10px] uppercase font-black tracking-tighter">Kembalian</p>
                                <p className="text-2xl font-black italic">
                                    {formatCurrency(change < 0 ? 0 : change)}
                                </p>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button onClick={() => setShowPayModal(false)} className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition">Batal</button>
                                <button 
                                    onClick={handleCheckout} 
                                    disabled={amountPaid < totalPrice}
                                    className="flex-1 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-50 disabled:grayscale transition active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <Wallet size={20} />
                                    Selesaikan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL STRUK PEMBAYARAN */}
            <StrukModal 
                isOpen={showStruk} 
                onClose={() => setShowStruk(false)} 
                data={lastTransaction} 
            />

            {/* SISI KIRI: KATALOG PRODUK */}
            <div className="w-2/3 bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Katalog Produk</h2>
                        <p className="text-sm text-slate-400 font-medium">Klik produk untuk menambah ke keranjang.</p>
                    </div>
                    <button 
                        onClick={fetchProducts} 
                        disabled={loading}
                        className="flex items-center gap-2 text-xs bg-slate-50 text-slate-600 px-4 py-2.5 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition font-black border border-slate-100 disabled:opacity-70"
                    >
                        <RefreshCcw size={14} className={loading ? 'animate-spin' : ''} />
                        {loading ? 'SINKRONISASI...' : 'SINKRON'}
                    </button>
                </div>

                <div className="relative mb-8">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                    <input 
                        type="text" 
                        placeholder="Cari barcode atau nama produk..." 
                        className="w-full bg-slate-50 border-none p-5 pl-14 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition text-slate-700 font-medium" 
                        value={search} 
                        onChange={(e) => setSearch(e.target.value)} 
                    />
                </div>
                
                <div className="grid grid-cols-3 gap-6 overflow-y-auto pr-2 custom-scrollbar">
                    {loading && products.length === 0 ? (
                        <div className="col-span-3 text-center py-20 animate-pulse text-slate-300 font-bold">Menghubungkan ke database...</div>
                    ) : filteredProducts.map((product) => (
                        <div 
                            key={product.id_produk} 
                            onClick={() => addToCart(product)} 
                            className="group relative border border-slate-100 p-5 rounded-[2rem] hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer transition-all duration-300 bg-white"
                        >
                            <div className="mb-3 flex justify-between items-start">
                                <span className="text-[9px] font-black text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md uppercase tracking-tighter">
                                    {product.id_produk}
                                </span>
                                <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${parseInt(product.stok) < 10 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                    <Package size={10} />
                                    {product.stok}
                                </div>
                            </div>
                            <p className="font-bold text-slate-700 text-lg group-hover:text-indigo-600 transition-colors truncate">
                                {product.nama_produk}
                            </p>
                            <div className="mt-4 flex flex-col">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Harga Satuan</p>
                                <p className="text-xl font-black text-slate-900">
                                    {formatCurrency(product.harga_jual || product.harga || 0)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* SISI KANAN: KERANJANG BELANJA */}
            <div className="w-1/3 bg-slate-900 rounded-[2.5rem] shadow-2xl p-8 flex flex-col relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-xl font-black text-white mb-8 flex items-center gap-3">
                        <div className="p-2 bg-indigo-500 rounded-xl">
                            <ShoppingCart size={20} className="text-white" />
                        </div>
                        Keranjang
                    </h2>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar relative z-10">
                    {cart.length === 0 ? (
                        <div className="text-center py-24 text-slate-600 border-2 border-dashed border-slate-800 rounded-3xl">
                            <p className="text-5xl mb-4 opacity-20">🛒</p>
                            <p className="text-xs font-black uppercase tracking-widest">Belum ada item</p>
                        </div>
                    ) : cart.map((item) => (
                        <div key={item.id_produk} className="p-4 bg-slate-800/50 rounded-2xl border border-slate-800 transition-all hover:bg-slate-800 group">
                            <div className="flex justify-between items-start mb-3">
                                <div className="max-w-[160px]">
                                    <p className="font-bold text-white text-sm truncate uppercase tracking-tight">{item.nama_produk}</p>
                                    <p className="text-[10px] text-slate-500 font-bold italic">{formatCurrency(item.harga)}</p>
                                </div>
                                <button onClick={() => deleteFromCart(item.id_produk)} className="text-slate-600 hover:text-rose-500 transition">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3 bg-slate-900 rounded-xl p-1 px-2 border border-slate-700">
                                    <button onClick={() => removeFromCart(item.id_produk)} className="text-rose-500 hover:bg-rose-500/10 p-1 rounded-lg transition"><Minus size={14} /></button>
                                    <span className="text-sm font-black text-white w-6 text-center">{item.qty}</span>
                                    <button onClick={() => addToCart(item)} className="text-emerald-500 hover:bg-emerald-500/10 p-1 rounded-lg transition"><Plus size={14} /></button>
                                </div>
                                <span className="font-black text-indigo-400 text-sm">{formatCurrency(item.harga * item.qty)}</span>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-8 pt-8 border-t border-slate-800 relative z-10">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Grand Total</p>
                            <p className="text-3xl font-black text-white tracking-tighter">{formatCurrency(totalPrice)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{cart.length} Items</p>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => setShowPayModal(true)}
                        disabled={cart.length === 0}
                        className={`w-full py-5 rounded-[1.5rem] font-black text-sm tracking-widest uppercase transition-all active:scale-95 flex items-center justify-center gap-3 ${
                            cart.length === 0 
                            ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                            : 'bg-indigo-600 text-white shadow-2xl shadow-indigo-500/20 hover:bg-indigo-500'
                        }`}
                    >
                        BAYAR SEKARANG
                    </button>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
            `}} />
        </div>
    );
};

export default Kasir;