import React, { useContext, useEffect, useState } from 'react';
import Logo from "../../assets/images/freshcart-logo.svg";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/Authcontext';
import { Cartcontext } from '../context/Cartcontext';

export default function Navbar() {
  const { numOfCartItems, getCardItem, displayWish, WishItems, runPendingAction, resetUserData } = useContext(Cartcontext);
  const navi = useNavigate();
  const { token, setToken } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function logout() {
    localStorage.removeItem('token');
    setToken(null);
    resetUserData();
    navi('/');
  }

  useEffect(() => {
    if (token) {
      // finish what the user tried as a guest (e.g. add to cart), then load their data
      runPendingAction().finally(() => {
        getCardItem();
        displayWish();
      });
    }
  }, [token]);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'text-emerald-600 bg-emerald-50 font-semibold'
        : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src={Logo} alt="FreshCart" className="h-8 w-auto transition-transform duration-300 group-hover:scale-105" />
          </Link>

          {/* Desktop Navigation Links (visible to everyone) */}
          {(
            <nav className="hidden md:flex items-center space-x-1">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/Product" className={navLinkClass}>
                Products
              </NavLink>
              <NavLink to="/Categories" className={navLinkClass}>
                Categories
              </NavLink>
              <NavLink to="/brands" className={navLinkClass}>
                Brands
              </NavLink>
              <NavLink to="/Wishlist" className={navLinkClass}>
                Wishlist
              </NavLink>
              {token && (
                <NavLink to="/allorders" className={navLinkClass}>
                  Orders
                </NavLink>
              )}
            </nav>
          )}

          {/* Action Icons / Buttons */}
          <div className="flex items-center gap-3">
            <>
                {/* Wishlist Link */}
                <Link
                  to="/Wishlist"
                  className="relative p-2 text-slate-600 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200"
                  title="Wishlist"
                >
                  <i className="fa-regular fa-heart text-xl"></i>
                  {WishItems?.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center shadow-xs">
                      {WishItems.length}
                    </span>
                  )}
                </Link>

                {/* Cart Icon Link */}
                <Link
                  to="/Cart"
                  className="relative p-2 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-all duration-200"
                  title="Shopping Cart"
                >
                  <i className="fa-solid fa-cart-shopping text-xl"></i>
                  {numOfCartItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center shadow-xs animate-pulse">
                      {numOfCartItems}
                    </span>
                  )}
                </Link>

                <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block"></div>
            </>
            {token ? (
                <button
                  onClick={logout}
                  className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg border border-slate-200 transition-all duration-200"
                >
                  <i className="fa-solid fa-right-from-bracket"></i>
                  Log out
                </button>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/Login"
                  className="text-xs font-semibold text-slate-700 hover:text-emerald-600 px-4 py-2 rounded-lg transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/Register"
                  className="text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm hover:shadow-emerald-200 px-4 py-2 rounded-lg transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            {(
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                <i className={`fa-solid ${isMenuOpen ? "fa-xmark text-xl" : "fa-bars text-xl"}`}></i>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1 shadow-lg animate-in slide-in-from-top duration-200">
          <NavLink
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <i className="fa-solid fa-house w-6 text-slate-400"></i> Home
          </NavLink>
          <NavLink
            to="/Product"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <i className="fa-solid fa-box-open w-6 text-slate-400"></i> Products
          </NavLink>
          <NavLink
            to="/Categories"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <i className="fa-solid fa-layer-group w-6 text-slate-400"></i> Categories
          </NavLink>
          <NavLink
            to="/brands"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <i className="fa-solid fa-tags w-6 text-slate-400"></i> Brands
          </NavLink>
          <NavLink
            to="/Wishlist"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <i className="fa-solid fa-heart w-6 text-slate-400"></i> Wishlist
          </NavLink>
          <NavLink
            to="/Cart"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <i className="fa-solid fa-cart-shopping w-6 text-slate-400"></i> Cart{numOfCartItems > 0 ? ` (${numOfCartItems})` : ''}
          </NavLink>
          {token && <NavLink
            to="/allorders"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-base font-medium ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <i className="fa-solid fa-receipt w-6 text-slate-400"></i> Orders
          </NavLink>}

          <div className="pt-2 border-t border-slate-100 mt-2">
            {token ? <button
              onClick={() => {
                setIsMenuOpen(false);
                logout();
              }}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-red-600 font-medium rounded-lg hover:bg-red-50"
            >
              <i className="fa-solid fa-right-from-bracket w-6"></i> Log out
            </button> : (
              <div className="grid grid-cols-2 gap-2">
                <Link to="/Login" onClick={() => setIsMenuOpen(false)} className="text-center text-sm font-semibold text-slate-700 border border-slate-200 px-4 py-2.5 rounded-lg">Sign In</Link>
                <Link to="/Register" onClick={() => setIsMenuOpen(false)} className="text-center text-sm font-semibold text-white bg-emerald-600 px-4 py-2.5 rounded-lg">Get Started</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}