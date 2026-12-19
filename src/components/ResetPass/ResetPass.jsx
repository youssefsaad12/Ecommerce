import axios from 'axios';
import { useFormik } from 'formik';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function ResetPass() {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const navigate = useNavigate();

  async function resetCode(values) {
    setErrorMsg(null);
    setLoading(true);
    values.resetCode = String(values.resetCode);
    try {
      const res = await axios.post(
        'https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',
        values
      );
      console.log(res);
      navigate('/newPass');
    } catch (error) {
      console.error(error);
      setErrorMsg(error.response?.data?.message || 'Invalid reset code. Please check and try again.');
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      resetCode: '',
    },
    onSubmit: resetCode,
  });

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto text-xl font-bold">
            🛡️
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Verify Code</h1>
          <p className="text-xs text-slate-500">Enter the verification code sent to your email</p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation text-base shrink-0"></i>
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="code" className="text-xs font-semibold text-slate-700 block">
              Verification Code
            </label>
            <div className="relative">
              <i className="fa-solid fa-shield-halved absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input
                type="text"
                onChange={formik.handleChange}
                value={formik.values.resetCode}
                name="resetCode"
                id="code"
                required
                className="w-full pl-9 pr-4 py-2.5 text-sm font-mono tracking-widest bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition text-center"
                placeholder="Enter reset code"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-emerald-200 transition-all duration-200 disabled:opacity-60"
          >
            {loading ? (
              <span>Verifying Code...</span>
            ) : (
              <span>Verify & Continue</span>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Didn't receive a code?{' '}
          <Link to="/forgot-password" className="font-bold text-emerald-600 hover:underline">
            Resend request
          </Link>
        </p>
      </div>
    </div>
  );
}

