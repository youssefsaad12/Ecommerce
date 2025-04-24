import React, { useContext, useEffect, useState } from 'react';
import Logo from "../../assets/images/freshcart-logo.svg"
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/Authcontext';
import { Cartcontext } from '../context/Cartcontext';


export default function Navbar() {
  const { numOfCartItems, getCardItem ,displayWish} = useContext(Cartcontext)
  const navi = useNavigate()
  const { token, setToken } = useContext(AuthContext)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  function logout() {
    localStorage.removeItem('token')
    setToken(null)
    navi('/Login')
  }
  useEffect(() => {
    getCardItem()
    displayWish()

  })

 
  return (
    <nav className="bg-white shadow-md sticky top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="FreshCart" className="w-32" />
        </Link>

        {/* Desktop Menu */}
        {token && (
          <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
            <li>
              <Link to="/" className="hover:text-green-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/Cart" className="hover:text-green-600 transition">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/Wishlist" className="hover:text-green-600 transition">
                Wishlist
              </Link>
            </li>
            <li>
              <Link
                to="/categories"
                className="hover:text-green-600 transition"
              >
                Categories
              </Link>
            </li>
            <li>
              <Link to="/brands" className="hover:text-green-600 transition">
                Brands
              </Link>
            </li>
            <li>
              <Link to="/Product" className="hover:text-green-600 transition">
                Products
              </Link>
            </li>
          </ul>
        )}

        
        <div className="flex items-center space-x-4">
          {token ? (
            <>
              {/* Cart Icon */}
              <Link to="/cart" className="relative">
                <i className="fa-solid fa-cart-shopping text-2xl text-gray-700 hover:text-green-600 transition"></i>
                {numOfCartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {numOfCartItems}
                  </span>
                )}
              </Link>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-700 transition"
              >
                Log out
              </button>
            </>
          ) : (
            <div className="flex space-x-2">
              <Link
                to="/login"
                className="bg-green-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-green-700 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="border border-green-500 text-green-600 px-4 py-2 rounded-lg shadow-md hover:bg-green-500 hover:text-white transition"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          {token && (
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 text-2xl"
            >
              <i
                className={`fa-solid ${isMenuOpen ? "fa-xmark" : "fa-bars"}`}
              ></i>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && token && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col space-y-2 p-4 text-gray-700 font-medium">
            <li>
              <Link to="/" className="hover:text-green-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-green-600 transition">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-green-600 transition">
                Wishlist
              </Link>
            </li>
            <li>
              <Link
                to="/categories"
                className="hover:text-green-600 transition"
              >
                Categories
              </Link>
            </li>
            <li>
              <Link to="/brands" className="hover:text-green-600 transition">
                Brands
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-green-600 transition">
                Products
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}




{/* <nav className='bg-green-500 flex py-5 items-center justify-around position-sticky top-0 left-0 right-0 '>
  <div>
    <img src={Logo} alt="" />
  </div>
  <div className='links'>
    {token ? <ul className='flex space-x-3 '>
      <li>
        <NavLink className="nav-link active:" to="/">Home</NavLink>
      </li>
      <li>
        <NavLink className="nav-link" to="/Categories">Categories</NavLink>
      </li>
      <li>
        <NavLink className="nav-link" to="/Brands">Wishlist</NavLink>
      </li>
      <li>
        <NavLink className="nav-link" to="/Product">Product</NavLink>
      </li>
    </ul> : null}
  </div>
  <div className='me-4'>
    {token ?
      <ul className='flex'>
        <li>
          <li>
            <Link to="cart"><i className="fa-solid relative text-gray-700 fa-cart-shopping text-3xl"><span className="absolute size-4 text-sm text-center  text-white bg-green-600 top-0 right-0 rounded ">{numOfCartItems}</span></i></Link>
          </li>
        </li>
        <li>
          <button className='cursor-pointer ps-1' onClick={logout}>Log out</button>
        </li>
        

      </ul>
      : <><Link to="/Login">Login</Link>
        <Link to="/Register">Register</Link></>}


  </div>
</nav> */}