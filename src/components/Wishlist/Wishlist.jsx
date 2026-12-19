import React, { useContext, useEffect } from 'react';
import { Cartcontext } from '../context/Cartcontext';
import Loader from '../Loader/Loader';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { displayWish, WishItems, addToCart, deleteWish } = useContext(Cartcontext);

  useEffect(() => {
    displayWish();
  }, []);

  if (!WishItems) {
    return <Loader />;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-5 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Saved Wishlist</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {WishItems.length ? `You have ${WishItems.length} item(s) saved for later` : 'Your wishlist is empty'}
          </p>
        </div>
        <Link
          to="/Product"
          className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition"
        >
          <i className="fa-solid fa-store text-[10px]"></i>
          <span>Explore Products</span>
        </Link>
      </div>

      {WishItems.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-xs my-8">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            <i className="fa-solid fa-heart"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">No Saved Items Yet</h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Click the heart icon on any product to save your favorite organic groceries here for easy access later!
          </p>
          <Link
            to="/Product"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-emerald-200 transition-all"
          >
            <span>Start Exploring</span>
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>
      ) : (
        /* Wishlist Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {WishItems.map((item) => (
            <div
              key={item.id || item._id}
              className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Product Image */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={item.imageCover}
                  alt={item.title}
                />
                <button
                  onClick={() => deleteWish(item.id || item._id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-slate-400 hover:text-red-600 hover:bg-white flex items-center justify-center shadow-xs transition-all"
                  title="Remove from wishlist"
                >
                  <i className="fa-solid fa-trash-can text-xs"></i>
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4 flex flex-col gap-2">
                <h3 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-emerald-600 transition">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-extrabold text-slate-900">
                    EGP {item.price?.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    In Stock
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 pt-0 space-y-2 mt-auto">
                <button
                  onClick={() => addToCart(item.id || item._id)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all"
                >
                  <i className="fa-solid fa-cart-plus"></i>
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={() => deleteWish(item.id || item._id)}
                  className="w-full text-center text-slate-400 hover:text-red-600 text-xs font-medium py-1 transition"
                >
                  Remove Item
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

