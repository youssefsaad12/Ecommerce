import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20 border-t border-slate-800 font-sans">
      {/* Newsletter Section */}
      <div className="border-b border-slate-800/80 bg-slate-950/40 py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">Stay up to date with FreshCart</h3>
              <p className="text-slate-400 text-sm mt-1">Get special discounts, weekly organic news & member perks delivered straight to your inbox.</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full md:w-80 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
              />
              <button className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-sm transition-all shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-emerald-500/20 text-emerald-400 p-2 rounded-xl text-xl font-bold">🛒</span>
              <span className="text-xl font-extrabold text-white tracking-tight">FreshCart</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Your primary destination for farm-fresh fruits, organic vegetables, and wholesome groceries delivered directly to your doorstep.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <i className="fab fa-facebook-f text-sm"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <i className="fab fa-instagram text-sm"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <i className="fab fa-twitter text-sm"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <i className="fab fa-youtube text-sm"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold text-white mb-4">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition">Home Marketplace</Link>
              </li>
              <li>
                <Link to="/Product" className="hover:text-emerald-400 transition">All Products</Link>
              </li>
              <li>
                <Link to="/Categories" className="hover:text-emerald-400 transition">Product Categories</Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-emerald-400 transition">Featured Brands</Link>
              </li>
              <li>
                <Link to="/Wishlist" className="hover:text-emerald-400 transition">Saved Wishlist</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-base font-semibold text-white mb-4">Contact Support</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-location-dot text-emerald-400 mt-1"></i>
                <span>123 Green Valley Way, Suite 400, Organic City</span>
              </li>
              <li className="flex items-center gap-2.5">
                <i className="fa-solid fa-phone text-emerald-400"></i>
                <span>+1 (800) 555-FRESH</span>
              </li>
              <li className="flex items-center gap-2.5">
                <i className="fa-solid fa-envelope text-emerald-400"></i>
                <span>support@freshcart.com</span>
              </li>
            </ul>
          </div>

          {/* Payment & Guarantees */}
          <div>
            <h4 className="text-base font-semibold text-white mb-4">Secure Shopping</h4>
            <p className="text-xs text-slate-400 mb-3">Guaranteed safe & encrypted checkout.</p>
            <div className="flex items-center gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/50 mb-4">
              <img className="h-6 w-auto grayscale hover:grayscale-0 transition" src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" />
              <img className="h-6 w-auto grayscale hover:grayscale-0 transition" src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
              <img className="h-6 w-auto grayscale hover:grayscale-0 transition" src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <i className="fa-solid fa-shield-halved"></i>
              <span>30-Day Freshness Guarantee</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} FreshCart Store Inc. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition">Shipping Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


