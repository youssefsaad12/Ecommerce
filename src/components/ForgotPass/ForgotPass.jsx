import axios from 'axios';
import { useFormik } from 'formik';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function ForgotPass() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function forgetPass(values) {
    try {
      setLoading(true);
      const res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', values);
      console.log(res);
      navigate('/reset-password');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    onSubmit: forgetPass,
  });

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto text-xl font-bold">
            🔑
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Forgot Password</h1>
          <p className="text-xs text-slate-500">Enter your account email to receive a verification code</p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="email" className="text-xs font-semibold text-slate-700 block">
              Your Registered Email
            </label>
            <div className="relative">
              <i className="fa-regular fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input
                type="email"
                onChange={formik.handleChange}
                value={formik.values.email}
                name="email"
                id="email"
                required
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                placeholder="name@example.com"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-emerald-200 transition-all duration-200 disabled:opacity-60"
          >
            {loading ? (
              <span>Sending Reset Code...</span>
            ) : (
              <span>Send Verification Code</span>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Remembered your password?{' '}
          <Link to="/Login" className="font-bold text-emerald-600 hover:underline">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

