import React, { useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [msg, setmsg] = useState(null);
  const [msg2, setmsg2] = useState(null);
  const [msg3, setmsg3] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  async function register(values) {
    setmsg(null);
    setmsg2(null);
    setmsg3(true);
    try {
      const res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', values);
      setmsg2(res.data.message);
      setTimeout(() => {
        navigate('/Login');
      }, 1000);
    } catch (error) {
      setmsg(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setmsg3(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: '',
    },
    onSubmit: register,
    validate: function (values) {
      let errors = {};
      const passregex = /^[A-Za-z0-9_]{6,20}$/;
      const phoneregex = /^01[0125][0-9]{8}$/;

      if (values.name.length < 3 || values.name.length > 20) {
        errors.name = 'Name must be between 3 and 20 characters';
      }
      if (!values.email.includes('@') || !values.email.includes('.')) {
        errors.email = 'Please enter a valid email address';
      }
      if (!passregex.test(values.password)) {
        errors.password = 'Password must be 6-20 characters long';
      }
      if (values.rePassword !== values.password) {
        errors.rePassword = 'Password confirmation does not match';
      }
      if (!phoneregex.test(values.phone)) {
        errors.phone = 'Enter a valid Egyptian phone number (e.g. 01012345678)';
      }
      return errors;
    },
  });

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-lg bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto text-xl font-bold shadow-2xs">
            ✨
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Create an Account</h1>
          <p className="text-xs text-slate-500">Join FreshCart today for exclusive grocery deals</p>
        </div>

        {/* Global Alert Messages */}
        {msg && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <i className="fa-solid fa-triangle-exclamation text-base shrink-0"></i>
            <span>{msg}</span>
          </div>
        )}
        {msg2 && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
            <i className="fa-solid fa-circle-check text-base shrink-0"></i>
            <span>Account created successfully! Redirecting to sign in...</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="space-y-1">
            <label htmlFor="name" className="text-xs font-semibold text-slate-700 block">
              Full Name
            </label>
            <div className="relative">
              <i className="fa-regular fa-user absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.name}
                type="text"
                name="name"
                id="name"
                placeholder="John Doe"
                required
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
              />
            </div>
            {formik.errors.name && formik.touched.name && (
              <p className="text-[11px] font-semibold text-red-500 mt-1 flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation"></i> {formik.errors.name}
              </p>
            )}
          </div>

          {/* Email & Phone Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

            <div className="space-y-1">
              <label htmlFor="phone" className="text-xs font-semibold text-slate-700 block">
                Phone Number
              </label>
              <div className="relative">
                <i className="fa-solid fa-phone absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.phone}
                  type="tel"
                  name="phone"
                  id="phone"
                  placeholder="01012345678"
                  required
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                />
              </div>
              {formik.errors.phone && formik.touched.phone && (
                <p className="text-[11px] font-semibold text-red-500 mt-1 flex items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation"></i> {formik.errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Password & Confirm Password Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="password" className="text-xs font-semibold text-slate-700 block">
                Password
              </label>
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
                  className="w-full pl-9 pr-8 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                />
              </div>
              {formik.errors.password && formik.touched.password && (
                <p className="text-[11px] font-semibold text-red-500 mt-1 flex items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation"></i> {formik.errors.password}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="rePassword" className="text-xs font-semibold text-slate-700 block">
                Confirm Password
              </label>
              <div className="relative">
                <i className="fa-solid fa-lock-keyhole absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.rePassword}
                  type={showPassword ? 'text' : 'password'}
                  name="rePassword"
                  id="rePassword"
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-8 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                />
              </div>
              {formik.errors.rePassword && formik.touched.rePassword && (
                <p className="text-[11px] font-semibold text-red-500 mt-1 flex items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation"></i> {formik.errors.rePassword}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
            >
              <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              <span>{showPassword ? 'Hide password' : 'Show password'}</span>
            </button>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={msg3}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-emerald-200 transition-all duration-200 disabled:opacity-60 mt-2"
          >
            {msg3 ? (
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-circle-notch animate-spin"></i> Creating Account...
              </span>
            ) : (
              <span>Register Account</span>
            )}
          </button>
        </form>

        {/* Bottom Link */}
        <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Already have an account?{' '}
          <Link to="/Login" className="font-bold text-emerald-600 hover:underline">
            Sign In here
          </Link>
        </p>
      </div>
    </div>
  );
}

