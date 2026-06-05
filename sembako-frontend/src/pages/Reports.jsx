import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { 
    Download, 
    FileText, 
    Table as TableIcon, 
    TrendingUp, 
    Package,
    ChevronRight
} from 'lucide-react';

const Reports = () => {
    const [reportData, setReportData] = useState({
        total_omset: 0,
        total_modal: 0,
        laba_bersih: 0,
        grafik: []
    });
    const [loading, setLoading] = useState(true);
    const [detailLoading, setDetailLoading] = useState(false);
    const [selectedDetail, setSelectedDetail] = useState(null); 
    
    const [filter, setFilter] = useState({
        bulan: String(new Date().getMonth() + 1),
        tahun: new Date().getFullYear()
    });

    const getLaporan = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token'); 
            const response = await axios.get(`http://localhost:8000/api/laporan/omset-laba`, {
                params: { bulan: filter.bulan, tahun: filter.tahun },
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                }
            });

            if (response.data.status === 'success') {
                const result = response.data.data;
                setReportData({
                    total_omset: result.total_omset || 0,
                    total_modal: result.total_modal || 0,
                    laba_bersih: result.laba_bersih || 0,
                    grafik: result.grafik || []
                });
                setSelectedDetail(null);
            }
        } catch (error) {
            console.error("Gagal ambil data laporan:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchDetailHarian = async (tanggal) => {
        setDetailLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`http://localhost:8000/api/laporan/detail-harian`, {
                params: { tanggal },
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                }
            });

            if (response.data.status === 'success') {
                // Mapping data untuk memastikan harga_beli terisi
                const mappedItems = (response.data.data || []).map(item => ({
                    ...item,
                    // Pastikan harga_beli diambil dari field yang benar (item langsung atau dari relasi product)
                    harga_beli: parseFloat(item.harga_beli || (item.product && item.product.harga_beli) || 0)
                }));

                setSelectedDetail({
                    tanggal: tanggal,
                    items: mappedItems
                });
            }
        } catch (error) {
            console.error("Gagal ambil detail barang:", error);
        } finally {
            setDetailLoading(false);
        }
    };

    const formatIDR = (val) => {
        const num = parseFloat(val) || 0;
        return num.toLocaleString('id-ID');
    };

    const downloadExcel = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            
            const allDetails = await Promise.all(
                reportData.grafik.map(async (day) => {
                    const res = await axios.get(`http://localhost:8000/api/laporan/detail-harian`, {
                        params: { tanggal: day.tanggal },
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    return { tanggal: day.tanggal, items: res.data.data || [] };
                })
            );

            const rows = [
                ["LAPORAN PENJUALAN & HARGA BELI"],
                [`Periode: ${filter.bulan} / ${filter.tahun}`],
                [""],
                ["RINGKASAN KEUANGAN"],
                ["Total Omset", parseInt(reportData.total_omset)],
                ["Total Modal", parseInt(reportData.total_modal)],
                ["Laba Bersih", parseInt(reportData.laba_bersih)],
                [""],
                ["DETAIL TRANSAKSI"],
                ["Tanggal", "Nama Produk", "Qty", "Harga Beli", "Harga Jual", "Total Modal", "Subtotal Jual"]
            ];

            allDetails.forEach(day => {
                day.items.forEach(item => {
                    const qty = parseInt(item.qty || 0);
                    // Perbaikan pengambilan Harga Beli untuk Excel
                    const hrgBeli = parseFloat(item.harga_beli || (item.product && item.product.harga_beli) || 0);
                    const hrgJual = parseFloat(item.harga_jual || 0);
                    
                    rows.push([
                        day.tanggal,
                        item.nama_produk,
                        qty,
                        hrgBeli,
                        hrgJual,
                        hrgBeli * qty,
                        parseInt(item.subtotal || hrgJual * qty)
                    ]);
                });
            });

            const worksheet = XLSX.utils.aoa_to_sheet(rows);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan_Profit");
            XLSX.writeFile(workbook, `Laporan_Profit_${filter.bulan}_${filter.tahun}.xlsx`);
        } catch (error) {
            alert("Gagal export Excel: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const downloadPDF = async () => {
        try {
            setLoading(true);
            const doc = new jsPDF('l', 'mm', 'a4'); 
            const token = localStorage.getItem('token');

            const allDetails = await Promise.all(
                reportData.grafik.map(async (day) => {
                    const res = await axios.get(`http://localhost:8000/api/laporan/detail-harian`, {
                        params: { tanggal: day.tanggal },
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    return { tanggal: day.tanggal, items: res.data.data || [] };
                })
            );

            doc.setFont("helvetica", "bold");
            doc.setFontSize(18);
            doc.text("LAPORAN RINCIAN PENJUALAN & LABA", 148, 20, { align: 'center' });
            
            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.text(`Periode: ${filter.bulan} / ${filter.tahun}`, 14, 30);
            doc.text(`Dicetak pada: ${new Date().toLocaleString('id-ID')}`, 14, 35);
            doc.line(14, 38, 282, 38);

            doc.setFont("helvetica", "bold");
            doc.text("RINGKASAN:", 14, 48);
            doc.setFont("helvetica", "normal");
            doc.text(`Total Omset  : Rp ${formatIDR(reportData.total_omset)}`, 14, 55);
            doc.text(`Total Modal  : Rp ${formatIDR(reportData.total_modal)}`, 80, 55);
            doc.setTextColor(0, 128, 0); 
            doc.text(`Laba Bersih  : Rp ${formatIDR(reportData.laba_bersih)}`, 150, 55);
            doc.setTextColor(0, 0, 0);

            const tableRows = [];
            allDetails.forEach(day => {
                day.items.forEach(item => {
                    const hrgBeli = parseFloat(item.harga_beli || (item.product && item.product.harga_beli) || 0);
                    const qty = parseInt(item.qty || 0);
                    const totalMdl = hrgBeli * qty;
                    
                    tableRows.push([
                        day.tanggal,
                        item.nama_produk,
                        qty,
                        `Rp ${formatIDR(hrgBeli)}`,
                        `Rp ${formatIDR(item.harga_jual)}`,
                        `Rp ${formatIDR(totalMdl)}`,
                        `Rp ${formatIDR(item.subtotal)}`
                    ]);
                });
            });

            autoTable(doc, {
                startY: 65,
                head: [['Tanggal', 'Nama Produk', 'Qty', 'Hrg Beli', 'Hrg Jual', 'Total Modal', 'Subtotal Jual']],
                body: tableRows,
                theme: 'striped',
                headStyles: { fillColor: [30, 41, 59] },
                styles: { fontSize: 8 },
                columnStyles: {
                    2: { halign: 'center' },
                    3: { halign: 'right' },
                    4: { halign: 'right' },
                    5: { halign: 'right' },
                    6: { halign: 'right' }
                }
            });

            doc.save(`Laporan_Lengkap_${filter.bulan}_${filter.tahun}.pdf`);
        } catch (error) {
            console.error(error);
            alert("Gagal export PDF: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getLaporan();
    }, [filter.bulan, filter.tahun]);

    return (
        <div className="p-6 bg-gray-50 min-h-screen font-sans text-slate-900">
            {/* Header & Button Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 flex items-center gap-3">
                        <TrendingUp className="text-indigo-600" size={32} />
                        Laporan Keuangan
                    </h1>
                    <p className="text-sm text-slate-500 font-medium">Monitoring performa bulanan dan margin laba.</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={downloadExcel}
                        disabled={loading}
                        className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition shadow-lg shadow-emerald-200 disabled:opacity-50"
                    >
                        <TableIcon size={18} /> {loading ? '...' : 'Export Excel'}
                    </button>
                    <button 
                        onClick={downloadPDF}
                        disabled={loading}
                        className="flex items-center gap-2 bg-rose-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-rose-700 transition shadow-lg shadow-rose-200 disabled:opacity-50"
                    >
                        <FileText size={18} /> {loading ? '...' : 'Export PDF'}
                    </button>
                </div>
            </div>

            {/* Statistik Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Omset</p>
                    <h3 className="text-2xl font-black text-slate-800">Rp {formatIDR(reportData.total_omset)}</h3>
                </div>
                <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Modal</p>
                    <h3 className="text-2xl font-black text-slate-800">Rp {formatIDR(reportData.total_modal)}</h3>
                </div>
                <div className="bg-indigo-600 p-6 rounded-[2rem] shadow-xl shadow-indigo-100">
                    <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest mb-1">Laba Bersih</p>
                    <h3 className="text-2xl font-black text-white">Rp {formatIDR(reportData.laba_bersih)}</h3>
                </div>
            </div>

            {/* Main Content: Table & Detail */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
                        <h2 className="font-black text-slate-800 uppercase text-xs tracking-widest">Riwayat Penjualan</h2>
                        <div className="flex gap-2">
                            <select 
                                value={filter.bulan} 
                                onChange={(e) => setFilter({...filter, bulan: e.target.value})}
                                className="text-xs font-bold p-2 rounded-lg bg-white border border-slate-200 shadow-sm"
                            >
                                {["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"].map((bln, i) => (
                                    <option key={i+1} value={i+1}>{bln}</option>
                                ))}
                            </select>
                            <input 
                                type="number" 
                                value={filter.tahun} 
                                onChange={(e) => setFilter({...filter, tahun: e.target.value})}
                                className="text-xs font-bold p-2 rounded-lg bg-white border border-slate-200 shadow-sm w-20"
                            />
                        </div>
                    </div>
                    <div className="p-4">
                        <table className="w-full border-separate border-spacing-y-2">
                            <thead>
                                <tr className="text-[10px] text-slate-400 uppercase font-black tracking-widest">
                                    <th className="px-6 py-2 text-left">Tanggal</th>
                                    <th className="px-6 py-2 text-right">Total Transaksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportData.grafik.map((item, index) => (
                                    <tr 
                                        key={index} 
                                        onClick={() => fetchDetailHarian(item.tanggal)}
                                        className={`cursor-pointer transition-all ${selectedDetail?.tanggal === item.tanggal ? 'bg-indigo-600 text-white shadow-lg scale-[1.01]' : 'bg-white hover:bg-indigo-50'} rounded-xl`}
                                    >
                                        <td className="px-6 py-4 font-bold text-sm rounded-l-xl">
                                            {new Date(item.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4 text-right font-black rounded-r-xl">
                                            <div className="flex items-center justify-end gap-2">
                                                Rp {formatIDR(item.total)}
                                                <ChevronRight size={14} className={selectedDetail?.tanggal === item.tanggal ? 'text-white' : 'text-slate-300'} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sidebar Detail */}
                <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8 h-fit sticky top-6">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Package size={20} />
                        </div>
                        <h3 className="font-black text-slate-800 text-xs uppercase tracking-widest">Detail Produk</h3>
                    </div>

                    {detailLoading ? (
                        <div className="py-10 text-center animate-pulse">
                            <p className="text-[10px] font-black text-slate-400 uppercase">Loading detail...</p>
                        </div>
                    ) : selectedDetail ? (
                        <div className="space-y-6">
                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {selectedDetail.items.map((prod, i) => (
                                    <div key={i} className="flex justify-between items-center border-b border-slate-50 pb-3 last:border-0">
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-slate-800">{prod.nama_produk}</p>
                                            <div className="flex flex-col">
                                                <p className="text-[11px] text-slate-400 font-semibold">
                                                    {prod.qty} pcs x Rp {formatIDR(prod.harga_jual)}
                                                </p>
                                                <p className="text-[10px] text-rose-500 font-bold italic">
                                                    Hrg Beli: Rp {formatIDR(prod.harga_beli)}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-sm font-black text-slate-900">Rp {formatIDR(prod.subtotal)}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 border-t-2 border-dashed border-slate-100 flex justify-between items-end">
                                <p className="text-[10px] font-black text-slate-400 uppercase">Subtotal Hari Ini</p>
                                <p className="text-xl font-black text-indigo-600">
                                    Rp {formatIDR(selectedDetail.items.reduce((acc, curr) => acc + (parseFloat(curr.subtotal) || 0), 0))}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[2rem]">
                            <p className="text-[10px] font-black text-slate-300 uppercase leading-relaxed">
                                Pilih tanggal untuk<br/>melihat item terjual
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Reports;