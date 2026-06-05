import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import PrivateRoute from './routes/PrivateRoute';

// Layouts
import LayoutAdmin from './components/LayoutAdmin';

// Pages
import Login from './pages/Login';
import DashboardAdmin from './pages/DashboardAdmin';
import Products from './pages/Products';
import StokManagement from './pages/StokManagement';
import Restock from './pages/Restock';
import Reports from './pages/Reports';
import Users from './pages/Users';
import Kasir from './pages/Kasir';
import PenggunaTerdaftar from './pages/PenggunaTerdaftar'; // <-- IMPORT PAGE BARU

// --- KOMPONEN LOADING SCREEN MINIMALIS ---
const LoadingScreen = () => (
  <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 border-2 border-indigo-600/20 rounded-full"></div>
      <div className="absolute inset-0 border-2 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
    </div>
    <div className="mt-4">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] animate-pulse">
        Processing
      </p>
    </div>
  </div>
);

// --- WRAPPER UNTUK LOGIC LOADING PER PINDAH PAGE ---
const AppContent = () => {
  const { loading } = useAuth();
  const location = useLocation();
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setIsNavigating(true);
    const timer = setTimeout(() => {
      setIsNavigating(false);
    }, 1000); 

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[999]">
        <div className="w-10 h-10 border-2 border-slate-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
        <h2 className="text-slate-400 text-[10px] font-black tracking-[0.3em] uppercase animate-pulse">
          Memeriksa Sesi
        </h2>
      </div>
    );
  }

  return (
    <>
      {isNavigating && <LoadingScreen />}

      <div className="min-h-screen bg-slate-50 font-sans antialiased">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          {/* --- GRUP ADMIN (Protected via PrivateRoute) --- */}
          <Route path="/dashboard" element={
            <PrivateRoute allowedRole="admin">
              <LayoutAdmin><DashboardAdmin /></LayoutAdmin>
            </PrivateRoute>
          } />
          
          <Route path="/produk" element={
            <PrivateRoute allowedRole="admin">
              <LayoutAdmin><Products /></LayoutAdmin>
            </PrivateRoute>
          } />

          <Route path="/stok" element={
            <PrivateRoute allowedRole="admin">
              <LayoutAdmin><StokManagement /></LayoutAdmin>
            </PrivateRoute>
          } />

          <Route path="/restock" element={
            <PrivateRoute allowedRole="admin">
              <LayoutAdmin><Restock /></LayoutAdmin>
            </PrivateRoute>
          } />

          <Route path="/laporan" element={
            <PrivateRoute allowedRole="admin">
              <LayoutAdmin><Reports /></LayoutAdmin>
            </PrivateRoute>
          } />

          {/* Route Pendaftaran User Baru */}
          <Route path="/users" element={
            <PrivateRoute allowedRole="admin">
              <LayoutAdmin><Users /></LayoutAdmin>
            </PrivateRoute>
          } />

          {/* --- INI ROUTE BARU UNTUK PENGGUNA TERDAFTAR --- */}
          <Route path="/pengguna-terdaftar" element={
            <PrivateRoute allowedRole="admin">
              <LayoutAdmin><PenggunaTerdaftar /></LayoutAdmin>
            </PrivateRoute>
          } />

          {/* --- GRUP KASIR (Protected via PrivateRoute) --- */}
          <Route path="/kasir" element={
            <PrivateRoute allowedRole="kasir">
              <Kasir />
            </PrivateRoute>
          } />

          {/* --- 404 FALLBACK --- */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
};

// --- MAIN APP ENTRY ---
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}