import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// 1. IMPORT CHART JS
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// 2. REGISTRASI KOMPONEN CHART
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const DashboardAdmin = () => {
    const navigate = useNavigate();
    
    // State Utama
    const [stats, setStats] = useState({
        pendapatan: 0,
        transaksi: 0,
        barangKeluar: 0
    });
    const [lowStockProducts, setLowStockProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // State Grafik
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: []
    });

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const headers = { Authorization: `Bearer ${token}` };

            // Ambil Stats (Pendapatan, Transaksi, dll)
            const resStats = await axios.get('http://localhost:8000/api/admin/stats', { headers });
            setStats(resStats.data);

            // Ambil Data Produk untuk Peringatan Stok
            const resProduk = await axios.get('http://localhost:8000/api/produk', { headers });
            const allProducts = Array.isArray(resProduk.data) ? resProduk.data : (resProduk.data.data || []);
            const alertStok = allProducts.filter(p => parseInt(p.stok) < 10);
            setLowStockProducts(alertStok);

            // Ambil Data Grafik Penjualan (Pastikan Backend lo punya endpoint ini)
            const resChart = await axios.get('http://localhost:8000/api/admin/sales-chart', { headers });
            const labels = resChart.data.map(item => item.date);
            const totals = resChart.data.map(item => item.total);

            setChartData({
                labels: labels,
                datasets: [
                    {
                        label: 'Penjualan (Rp)',
                        data: totals,
                        fill: true,
                        backgroundColor: 'rgba(79, 70, 229, 0.1)', // Warna indigo transparan bawah garis
                        borderColor: '#4f46e5', // Warna garis indigo
                        borderWidth: 3,
                        pointBackgroundColor: '#4f46e5',
                        tension: 0.4, // Membuat garis melengkung (smooth)
                    },
                ],
            });

        } catch (error) {
            console.error("Dashboard Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
        const interval = setInterval(fetchDashboardData, 60000);
        return () => clearInterval(interval);
    }, []);

    // Konfigurasi Chart
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1e293b',
                titleFont: { size: 12 },
                bodyFont: { size: 14, weight: 'bold' },
                padding: 12,
                displayColors: false,
                callbacks: {
                    label: (context) => `Rp ${context.raw.toLocaleString('id-ID')}`
                }
            }
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
            y: { 
                beginAtZero: true, 
                grid: { color: '#f1f5f9' },
                ticks: {
                    color: '#94a3b8',
                    callback: (value) => value >= 1000 ? value / 1000 + 'k' : value
                }
            }
        }
    };

    const summaryCards = [
        { title: 'Pendapatan Hari Ini', value: `Rp ${stats.pendapatan.toLocaleString('id-ID')}`, icon: '💰', color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { title: 'Total Transaksi', value: `${stats.transaksi} Transaksi`, icon: '💳', color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Barang Keluar', value: `${stats.barangKeluar} Item`, icon: '📦', color: 'text-orange-600', bg: 'bg-orange-50' },
    ];

    return (
        <div className="p-4 md:p-8 space-y-8 bg-slate-50 min-h-screen">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dashboard Utama</h1>
                    <p className="text-slate-500 mt-1">Pantau performa bisnis real-time.</p>
                </div>
                <button 
                    onClick={fetchDashboardData}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 transition"
                >
                    {loading ? '🔄 Memproses...' : '🔄 Refresh Data'}
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {summaryCards.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                        <div className="flex justify-between items-start">
                            <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl text-2xl group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Live</span>
                        </div>
                        <div className="mt-6">
                            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wide">{stat.title}</p>
                            <h3 className="text-2xl font-black text-slate-800 mt-1">
                                {loading ? '...' : stat.value}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* GRAFIK TREN PENJUALAN */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">Tren Penjualan</h3>
                            <p className="text-sm text-slate-400">Statistik harian penjualan</p>
                        </div>
                    </div>
                    
                    <div className="h-72">
                        {chartData.labels && chartData.labels.length > 0 ? (
                            <Line data={chartData} options={chartOptions} />
                        ) : (
                            <div className="h-full w-full bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
                                <div className="text-4xl mb-3 animate-pulse">📈</div>
                                <p className="text-sm text-slate-400 font-medium">Belum ada data transaksi untuk ditampilkan.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Peringatan Stok */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col min-h-[400px]">
                    <div className="flex items-center gap-2 mb-6">
                        <h3 className="text-lg font-bold text-slate-800">Peringatan Stok</h3>
                        {lowStockProducts.length > 0 && (
                            <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full animate-pulse">
                                {lowStockProducts.length}
                            </span>
                        )}
                    </div>
                    
                    <div className="flex-1 space-y-4 overflow-y-auto max-h-[350px] pr-2 custom-scrollbar">
                        {lowStockProducts.length > 0 ? (
                            lowStockProducts.map((product, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-red-50 rounded-2xl border border-red-100 hover:bg-red-100 transition-colors">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold text-slate-800 uppercase truncate">{product.nama_produk}</p>
                                        <p className="text-xs text-red-600 font-semibold mt-1">Sisa: {product.stok} unit</p>
                                    </div>
                                    <div className="ml-4 text-xl">⚠️</div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="text-4xl mb-4 grayscale opacity-30">📦</div>
                                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Semua Stok Aman</p>
                            </div>
                        )}
                    </div>

                    <button 
                        onClick={() => navigate('/stok')}
                        className="w-full mt-8 py-4 text-sm font-black text-indigo-600 bg-indigo-50 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all duration-300"
                    >
                        KELOLA STOK BARANG
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardAdmin;