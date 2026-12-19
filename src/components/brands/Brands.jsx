import React, { useContext, useEffect } from 'react';
import Loader from './../Loader/Loader';
import { Lastcontext } from '../context/Lastcontext';

export default function Brands() {
  const { getAllBrands, allBrands, getSpecBrand } = useContext(Lastcontext);

  useEffect(() => {
    getAllBrands();
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs text-center sm:text-left">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          Partner Network
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
          Featured Brands
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          Discover top organic manufacturers, eco-farms, and trusted grocery suppliers.
        </p>
      </div>

      {/* Brands Grid */}
      {allBrands ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {allBrands.map((item) => (
            <div
              key={item._id || item.id}
              onClick={() => getSpecBrand(item._id)}
              className="group bg-white border border-slate-200/80 rounded-3xl p-4 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-emerald-200 transition-all duration-300 flex flex-col items-center justify-between cursor-pointer"
            >
              <div className="w-full aspect-4/3 rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center p-4 mb-3">
                <img
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />
              </div>
              <h3 className="font-extrabold text-slate-900 text-base group-hover:text-emerald-600 transition-colors text-center">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      ) : (
        <Loader />
      )}
    </div>
  );
}