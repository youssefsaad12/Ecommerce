import React, { useState, useContext } from 'react';
import { useFormik } from 'formik';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/Authcontext';
import { jwtDecode } from 'jwt-decode';

export default function Login() {
  const [msg, setmsg] = useState(null);
  const [msg2, setmsg2] = useState(null);
  const [msg3, setmsg3] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate2 = useNavigate();
  const { setToken } = useContext(AuthContext);

  async function login(values) {
    setmsg(null);
    setmsg2(null);
    setmsg3(true);
    try {
      const res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', values);
      setmsg2(res.data.message);
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      jwtDecode(res.data.token);
      // go back to where the guest was before being asked to sign in
      const back = sessionStorage.getItem('redirectAfterLogin') || '/';
      sessionStorage.removeItem('redirectAfterLogin');
      setTimeout(() => {
        navigate2(back, { replace: true });
      }, 800);
    } catch (error) {
      setmsg(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setmsg3(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: login,
    validate: function (values) {
      let errors = {};
      const passregex = /^[A-Za-z0-9_]{6,20}$/;

      if (!values.email.includes('@') || !values.email.includes('.')) {
        errors.email = 'Please enter a valid email address';
      }
      if (!passregex.test(values.password)) {
        errors.password = 'Password must be 6-20 characters long';
      }
      return errors;
    },
  });

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto text-xl font-bold shadow-2xs">
            🛒
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Welcome Back</h1>
          <p className="text-xs text-slate-500">Sign in to access your FreshCart account</p>
        </div>

        {sessionStorage.getItem('redirectAfterLogin') && !msg2 && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold flex items-center gap-2">
            <i className="fa-solid fa-lock text-base shrink-0"></i>
            <span>Sign in to continue shopping. New here? Create a free account below.</span>
          </div>
        )}

        {/* Global Error/Success Message */}
        {msg && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <i className="fa-solid fa-triangle-exclamation text-base shrink-0"></i>
            <span>{msg}</span>
          </div>
        )}
        {msg2 && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
            <i className="fa-solid fa-circle-check text-base shrink-0"></i>
            <span>Logged in successfully! Redirecting...</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div className="space-y-1">
            <label htmlFor="email" className="text-xs font-semibold text-slate-700 block">
              Email Address
            </label>
            <div className="relative">
              <i className="fa-regular fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.email}
                type="email"
                name="email"
                id="email"
                placeholder="name@example.com"
                required
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
              />
            </div>
            {formik.errors.email && formik.touched.email && (
              <p className="text-[11px] font-semibold text-red-500 mt-1 flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation"></i> {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-xs font-semibold text-slate-700 block">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs font-semibold text-emerald-600 hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <i className="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.password}
                type={showPassword ? 'text' : 'password'}
                name="password"
                id="password"
                placeholder="••••••••"
                required
                className="w-full pl-9 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            {formik.errors.password && formik.touched.password && (
              <p className="text-[11px] font-semibold text-red-500 mt-1 flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation"></i> {formik.errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={msg3}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-emerald-200 transition-all duration-200 disabled:opacity-60 mt-2"
          >
            {msg3 ? (
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-circle-notch animate-spin"></i> Signing in...
              </span>
            ) : (
              <span>Sign In to Account</span>
            )}
          </button>
        </form>

        {/* Footer Prompt */}
        <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Don't have an account yet?{' '}
          <Link to="/Register" className="font-bold text-emerald-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

