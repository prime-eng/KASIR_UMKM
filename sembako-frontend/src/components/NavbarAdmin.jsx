import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// Import ikon Users untuk menu Pengguna Terdaftar
import { 
  LayoutDashboard, 
  Package, 
  BarChart3, 
  UserPlus, 
  Users, 
  LogOut,
  ShieldCheck
} from 'lucide-react';

const NavbarAdmin = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation(); // Untuk mendeteksi menu mana yang aktif

    const handleLogout = () => {
        if (window.confirm('Apakah Anda yakin ingin keluar?')) {
            logout();
            navigate('/login');
        }
    };

    // Helper untuk styling menu aktif
    const isActive = (path) => location.pathname === path;

    const menuItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Manajemen Stok', path: '/stok', icon: <Package size={20} /> },
        { name: 'Laporan Omset', path: '/laporan', icon: <BarChart3 size={20} /> },
        { name: 'Daftarkan Kasir', path: '/users', icon: <UserPlus size={20} /> },
        // --- MENU BARU ---
        { name: 'Pengguna Terdaftar', path: '/pengguna-terdaftar', icon: <Users size={20} /> },
    ];

    return (
        <nav className="bg-slate-900 text-slate-300 w-64 min-h-screen p-6 flex flex-col fixed left-0 top-0 shadow-xl z-50">
            {/* BRANDING */}
            <div className="mb-10 px-2">
                <div className="flex items-center gap-2 mb-1">
                    <div className="bg-indigo-600 p-1.5 rounded-lg">
                        <ShieldCheck size={24} className="text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-white tracking-tight">
                        KALUX<span className="text-indigo-500">OS</span>
                    </h2>
                </div>
                <p className="text-[10px] text-slate-500 font-bold tracking-[0.2em] uppercase pl-1">
                    Admin Dashboard
                </p>
            </div>

            {/* NAVIGASI UTAMA */}
            <div className="flex flex-col space-y-2 flex-grow">
                {menuItems.map((item) => (
                    <Link 
                        key={item.path}
                        to={item.path} 
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 group ${
                            isActive(item.path) 
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40' 
                            : 'hover:bg-slate-800 hover:text-white text-slate-400'
                        }`}
                    >
                        <span className={`${isActive(item.path) ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`}>
                            {item.icon}
                        </span>
                        <span className="text-sm">{item.name}</span>
                    </Link>
                ))}
            </div>

            {/* USER INFO & LOGOUT */}
            <div className="pt-6 border-t border-slate-800">
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors group"
                >
                    <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default NavbarAdmin;