import React from 'react';
import useCategories from '../../hooks/useCategories';
import Loader from '../Loader/Loader';

export default function Categories() {
  const { cat } = useCategories();

  if (!cat) {
    return <Loader />;
  }

  const categoryList = cat?.data?.data || [];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs text-center sm:text-left">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          Browse Catalog
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
          Product Categories
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          Explore our wide range of farm-fresh groceries categorized for your convenience.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categoryList.map((category) => (
          <div
            key={category._id}
            className="group bg-white border border-slate-200/80 rounded-3xl p-4 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-emerald-200 transition-all duration-300 flex flex-col items-center cursor-pointer"
          >
            <div className="w-full aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4">
              <img
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                src={category.image}
                alt={category.name}
              />
            </div>
            <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-emerald-600 transition-colors text-center">
              {category.name}
            </h3>
            <span className="text-xs font-medium text-slate-400 mt-1">Explore Items &rarr;</span>
          </div>
        ))}
      </div>
    </div>
  );
}

