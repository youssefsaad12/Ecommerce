import axios from 'axios';
import { useFormik } from 'formik';
import React, { useContext, useState } from 'react';
import { Cartcontext } from './../context/Cartcontext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function Order() {
  const { CartId, setNumOfCartItems, totalPrice } = useContext(Cartcontext);
  const [paymentType, setPaymentType] = useState('cash');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleOrderSubmit(values) {
    setLoading(true);
    if (paymentType === 'cash') {
      await cashorder(values);
    } else {
      await visaorder(values);
    }
    setLoading(false);
  }

  async function cashorder(values) {
    try {
      const res = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/${CartId}`,
        values,
        {
          headers: {
            token: localStorage.getItem('token'),
          },
        }
      );
      if (res.data.status === 'success') {
        toast.success('Order placed successfully via Cash on Delivery!');
        setNumOfCartItems(0);
        navigate('/allorders');
      }
    } catch (error) {
      console.error('Cash Order Error:', error);
      toast.error('Failed to place order. Please try again.');
    }
  }

  async function visaorder(values) {
    try {
      const res = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${CartId}?url=${window.location.origin}`,
        values,
        {
          headers: {
            token: localStorage.getItem('token'),
          },
        }
      );
      if (res.data.session?.url) {
        toast.loading('Redirecting to secure Visa gateway...');
        window.location.href = res.data.session.url;
      }
    } catch (error) {
      console.error('Visa Order Error:', error);
      toast.error('Failed to initialize payment gateway.');
    }
  }

  const formik = useFormik({
    initialValues: {
      shippingAddress: {
        details: '',
        phone: '',
        city: '',
      },
    },
    onSubmit: handleOrderSubmit,
  });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-3xl">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          Secure Checkout
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
          Shipping & Payment Details
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          Please specify your delivery address and choose a payment method.
        </p>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          {/* Shipping Address Section */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
              <i className="fa-solid fa-location-dot text-emerald-600"></i>
              <span>1. Delivery Address</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* City Input */}
              <div className="space-y-1.5 sm:col-span-1">
                <label htmlFor="city" className="text-xs font-semibold text-slate-700">
                  City / Governorate
                </label>
                <div className="relative">
                  <i className="fa-solid fa-city absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                  <input
                    type="text"
                    id="city"
                    required
                    placeholder="e.g. Cairo"
                    value={formik.values.shippingAddress.city}
                    onChange={(e) => formik.setFieldValue('shippingAddress.city', e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Phone Input */}
              <div className="space-y-1.5 sm:col-span-1">
                <label htmlFor="phone" className="text-xs font-semibold text-slate-700">
                  Phone Number
                </label>
                <div className="relative">
                  <i className="fa-solid fa-phone absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="e.g. 01010800921"
                    value={formik.values.shippingAddress.phone}
                    onChange={(e) => formik.setFieldValue('shippingAddress.phone', e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Address Details */}
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="details" className="text-xs font-semibold text-slate-700">
                  Detailed Address (Building, Street, Apartment)
                </label>
                <div className="relative">
                  <i className="fa-solid fa-house-chimney absolute left-3.5 top-3 text-slate-400 text-xs"></i>
                  <textarea
                    id="details"
                    required
                    rows={2}
                    placeholder="e.g. 15 Gardenia St, Flat 402"
                    value={formik.values.shippingAddress.details}
                    onChange={(e) => formik.setFieldValue('shippingAddress.details', e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Selector Cards */}
          <div className="space-y-4 pt-2">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
              <i className="fa-solid fa-credit-card text-emerald-600"></i>
              <span>2. Payment Option</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Cash Option Card */}
              <div
                onClick={() => setPaymentType('cash')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${
                  paymentType === 'cash'
                    ? 'border-emerald-600 bg-emerald-50/50 shadow-2xs'
                    : 'border-slate-200 bg-slate-50 hover:bg-white'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                  paymentType === 'cash' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  <i className="fa-solid fa-hand-holding-dollar"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Cash on Delivery</h3>
                  <p className="text-xs text-slate-500">Pay when order arrives at your door</p>
                </div>
              </div>

              {/* Visa Option Card */}
              <div
                onClick={() => setPaymentType('visa')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${
                  paymentType === 'visa'
                    ? 'border-emerald-600 bg-emerald-50/50 shadow-2xs'
                    : 'border-slate-200 bg-slate-50 hover:bg-white'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                  paymentType === 'visa' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  <i className="fa-brands fa-cc-visa"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Online Credit / Visa</h3>
                  <p className="text-xs text-slate-500">Fast & 100% encrypted checkout</p>
                </div>
              </div>
            </div>
          </div>

          {/* Total & Submit Button */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Order Total</span>
              <span className="text-2xl font-black text-emerald-600">
                EGP {totalPrice ? totalPrice.toLocaleString() : '0'}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-md hover:shadow-emerald-200 transition-all duration-200 disabled:opacity-50"
            >
              {loading ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <span>Complete Purchase</span>
                  <i className="fa-solid fa-check text-xs"></i>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

