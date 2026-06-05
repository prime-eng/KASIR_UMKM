import React from 'react';
import { X, Printer, CheckCircle } from 'lucide-react';

const StrukModal = ({ isOpen, onClose, data }) => {
    if (!isOpen || !data) return null;

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(val);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[200] p-4">
            <div className="bg-white rounded-[2rem] w-full max-w-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                
                {/* Header Modal (Tidak Ikut Terprint) */}
                <div className="p-6 flex justify-between items-center border-b border-dashed print:hidden">
                    <div className="flex items-center gap-2 text-emerald-600">
                        <CheckCircle size={20} />
                        <span className="font-bold">Transaksi Berhasil</span>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                {/* Area Struk (Yang akan di-print) */}
                <div className="p-8 bg-white text-slate-800 font-mono text-sm" id="printable-struk">
                    <div className="text-center mb-6">
                        <h2 className="font-black text-lg uppercase tracking-widest">SEMBAKO PAK MAEL</h2>
                        <p className="text-[10px] text-slate-500">Jl. CIUMBULEUIT No.1945</p>
                        <div className="border-b border-dashed border-slate-300 my-4"></div>
                    </div>

                    <div className="space-y-1 text-[11px] mb-4">
                        <div className="flex justify-between">
                            <span>ID Transaksi:</span>
                            <span className="font-bold">{data.id_transaksi}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Kasir:</span>
                            <span>{data.nama_kasir || 'Admin'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Waktu:</span>
                            <span>{new Date().toLocaleString('id-ID')}</span>
                        </div>
                        {/* Menambahkan Metode Pembayaran */}
                        <div className="flex justify-between border-t border-slate-100 pt-1 mt-1">
                            <span>Metode Bayar:</span>
                            <span className="font-bold uppercase text-emerald-700">Tunai</span>
                        </div>
                    </div>

                    <div className="border-b border-dashed border-slate-300 my-4"></div>

                    {/* Daftar Item */}
                    <div className="space-y-3 mb-6">
                        {data.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-start">
                                <div className="flex-1 pr-4">
                                    <p className="font-bold uppercase text-[11px]">{item.nama_produk}</p>
                                    <p className="text-[10px] text-slate-500">
                                        {item.qty} x {formatCurrency(item.harga)}
                                    </p>
                                </div>
                                <span className="font-bold">{formatCurrency(item.qty * item.harga)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-b border-dashed border-slate-300 my-4"></div>

                    <div className="space-y-1">
                        <div className="flex justify-between text-base font-black">
                            <span>TOTAL</span>
                            <span>{formatCurrency(data.total_harga)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>TUNAI</span>
                            <span>{formatCurrency(data.bayar)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>KEMBALI</span>
                            <span>{formatCurrency(data.kembalian)}</span>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-[10px] font-bold uppercase tracking-widest">Terima Kasih</p>
                        <p className="text-[9px] text-slate-400">Barang yang sudah dibeli tidak dapat ditukar</p>
                    </div>
                </div>

                {/* Footer Tombol (Tidak Ikut Terprint) */}
                <div className="p-6 bg-slate-50 flex gap-3 print:hidden">
                    <button 
                        onClick={handlePrint}
                        className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition"
                    >
                        <Printer size={18} />
                        Cetak Struk
                    </button>
                    <button 
                        onClick={onClose}
                        className="flex-1 bg-white border border-slate-200 text-slate-600 py-3 rounded-xl font-bold hover:bg-slate-100 transition"
                    >
                        Selesai
                    </button>
                </div>
            </div>

            {/* CSS Khusus Print */}
            <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                    body * { visibility: hidden; }
                    #printable-struk, #printable-struk * { visibility: visible; }
                    #printable-struk { 
                        position: absolute; 
                        left: 0; 
                        top: 0; 
                        width: 100%;
                        padding: 0;
                        margin: 0;
                    }
                    /* Menghilangkan margin browser default saat print */
                    @page { margin: 0; }
                }
            `}} />
        </div>
    );
};

export default StrukModal;