import React from 'react';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/20 backdrop-blur-xs flex flex-col items-center justify-center min-h-[300px] gap-3">
      <div className="loader-spinner"></div>
      <p className="text-xs font-semibold text-emerald-700 bg-white/90 px-3 py-1 rounded-full shadow-xs border border-emerald-100 animate-pulse">
        Loading...
      </p>
    </div>
  );
}

