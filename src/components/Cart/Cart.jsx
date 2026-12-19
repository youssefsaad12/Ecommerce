import React, { useContext, useEffect } from 'react';
import { Cartcontext } from '../context/Cartcontext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { getCardItem, allCartitems, updateCardItem, totalPrice, deleteCardItem } = useContext(Cartcontext);

  useEffect(() => {
    getCardItem();
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-5 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Shopping Cart</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {allCartitems?.length ? `You have ${allCartitems.length} item(s) in your cart` : 'Your cart is empty'}
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition"
        >
          <i className="fa-solid fa-arrow-left text-[10px]"></i>
          <span>Continue Shopping</span>
        </Link>
      </div>

      {!allCartitems || allCartitems.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-xs my-8">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Your Cart is Currently Empty</h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Looks like you haven't added anything to your cart yet. Explore our farm-fresh organic products and start shopping!
          </p>
          <Link
            to="/Product"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-emerald-200 transition-all"
          >
            <i className="fa-solid fa-store"></i>
            <span>Browse Products</span>
          </Link>
        </div>
      ) : (
        /* Main 2-Column Cart Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs">
              <div className="divide-y divide-slate-100">
                {allCartitems.map((item) => (
                  <div key={item.product.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 hover:bg-slate-50/50 transition">
                    {/* Image & Title */}
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/60">
                        <img
                          src={item.product.imageCover}
                          alt={item.product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base line-clamp-1">
                          {item.product.title}
                        </h3>
                        <p className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md w-fit">
                          EGP {item.price?.toLocaleString()} each
                        </p>
                      </div>
                    </div>

                    {/* Quantity Controls & Price */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                        <button
                          disabled={item.count <= 1}
                          onClick={() => updateCardItem(item.product.id, item.count - 1)}
                          className="w-7 h-7 rounded-lg bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition"
                          title="Decrease quantity"
                        >
                          <i className="fa-solid fa-minus text-[10px]"></i>
                        </button>
                        <span className="w-10 text-center font-bold text-sm text-slate-800">
                          {item.count}
                        </span>
                        <button
                          onClick={() => updateCardItem(item.product.id, item.count + 1)}
                          className="w-7 h-7 rounded-lg bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition"
                          title="Increase quantity"
                        >
                          <i className="fa-solid fa-plus text-[10px]"></i>
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="text-right">
                        <span className="text-xs text-slate-400 block font-medium">Subtotal</span>
                        <span className="text-base font-extrabold text-slate-900">
                          EGP {(item.price * item.count)?.toLocaleString()}
                        </span>
                      </div>

                      {/* Delete Action */}
                      <button
                        onClick={() => deleteCardItem(item.product.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                        title="Remove item"
                      >
                        <i className="fa-regular fa-trash-can text-base"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-6">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-slate-900">EGP {totalPrice?.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md text-xs">FREE</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Taxes</span>
                  <span className="text-xs text-slate-400">Calculated at checkout</span>
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-base font-extrabold text-slate-900">
                  <span>Total Amount</span>
                  <span className="text-xl text-emerald-600">EGP {totalPrice?.toLocaleString()}</span>
                </div>
              </div>

              {/* Promo Code Box */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500">Promo Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter coupon"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 uppercase"
                  />
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition">
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout CTA */}
              <Link to="/Order" className="block">
                <button className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm px-6 py-3.5 rounded-2xl shadow-md hover:shadow-emerald-200 transition-all duration-200">
                  <span>Proceed to Checkout</span>
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>
              </Link>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
                <i className="fa-solid fa-lock text-emerald-500"></i>
                <span>256-Bit SSL Encrypted Payment</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

