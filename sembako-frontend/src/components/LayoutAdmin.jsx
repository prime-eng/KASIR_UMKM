import React from 'react';
import NavbarAdmin from './NavbarAdmin';

const LayoutAdmin = ({ children }) => {
    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* NavbarAdmin sekarang berfungsi sebagai Sidebar (Fixed).
                Komponen ini tetap dipanggil di sini.
            */}
            <NavbarAdmin />
            
            {/* KONTEN UTAMA:
                - ml-64: Memberikan margin kiri selebar Sidebar agar tidak tumpang tindih.
                - bg-slate-50: Warna dasar yang bersih dan modern.
                - transition-all: Untuk animasi halus jika nanti ada perubahan responsif.
            */}
            <main className="flex-1 ml-64 min-h-screen transition-all duration-300">
                {/* Container Konten:
                    - p-8: Padding yang lega agar data tidak sesak.
                    - max-w-7xl: Menjaga konten tetap rapi di layar lebar.
                */}
                <div className="max-w-7xl mx-auto p-8">
                    {/* Header Decorative (Opsional: Memberikan kesan kedalaman) */}
                    <div className="mb-8 flex flex-col gap-1">
                        <div className="h-1 w-12 bg-indigo-600 rounded-full mb-2"></div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Workspace / System
                        </p>
                    </div>

                    {/* Render halaman (Stok, Dashboard, dll) di sini */}
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LayoutAdmin;