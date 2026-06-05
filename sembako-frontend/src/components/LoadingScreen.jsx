import React from 'react';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white/80 backdrop-blur-md">
            {/* Animasi Spinner Minimalis */}
            <div className="relative w-12 h-12">
                {/* Lingkaran Dasar (Semi Transparan) */}
                <div className="absolute inset-0 border-2 border-indigo-600/10 rounded-full"></div>
                
                {/* Lingkaran Progress (Solid & Tipis) */}
                <div className="absolute inset-0 border-2 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            
            {/* Teks Minimalis */}
            <div className="mt-4 flex flex-col items-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] animate-pulse">
                    Processing
                </p>
            </div>
            
            {/* Watermark Tipis di Bawah */}
            <p className="absolute bottom-8 text-[8px] font-bold text-slate-300 tracking-[0.2em] uppercase">
                Kalux System v1.0
            </p>
        </div>
    );
};

export default LoadingScreen;