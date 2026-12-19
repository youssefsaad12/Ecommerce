import React, { useContext, useEffect, useState } from 'react';
import Loader from './../Loader/Loader';
import { Lastcontext } from '../context/Lastcontext';
import Productcard from '../Productcard/Productcard';

export default function Product() {
  const { getProduct, allProducts } = useContext(Lastcontext);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    getProduct();
  }, []);

  const filteredProducts = allProducts?.filter((item) =>
    item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Store Catalog
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            All Products
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Browse our complete selection of fresh produce, organic items, and groceries.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
          <input
            type="text"
            placeholder="Search by product or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>
      </div>

      {/* Grid Content */}
      {!allProducts ? (
        <Loader />
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <Productcard product={item} key={item._id} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center max-w-md mx-auto my-8">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400 text-2xl">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-1">No Matching Products</h3>
          <p className="text-slate-500 text-xs mb-4">We couldn't find any products matching "{searchTerm}".</p>
          <button
            onClick={() => setSearchTerm('')}
            className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 transition"
          >
            Clear Search Filter
          </button>
        </div>
      )}
    </div>
  );
}