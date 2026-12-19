import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

// Protects pages that need an account (cart, wishlist, checkout, orders).
// Guests are sent to sign in and brought back here afterwards.
export default function Guard({ children }) {
  const token = localStorage.getItem('token')
  const location = useLocation()
  if (token) return <>{children}</>
  sessionStorage.setItem('redirectAfterLogin', location.pathname)
  return <Navigate to="/Login" replace />
}
