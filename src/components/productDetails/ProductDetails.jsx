import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SwiperSlide, Swiper } from 'swiper/react';
import 'swiper/css';
import { Cartcontext } from '../context/Cartcontext';
import Loader from '../Loader/Loader';

export default function ProductDetails() {
  const { addToCart, addToWishList, checkedWish, deleteWish } = useContext(Cartcontext);
  const { id } = useParams();
  const [det, setDet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  async function getDetails() {
    try {
      setLoading(true);
      const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
      setDet(data.data);
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setLoading(false);
    }
  }

  const isWishlisted = checkedWish?.includes(id);

  const handleWishClick = () => {
    if (isWishlisted) {
      deleteWish(id);
    } else {
      addToWishList(id);
    }
  };

  useEffect(() => {
    getDetails();
  }, [id]);

  if (loading || !det) {
    return <Loader />;
  }

  const rating = Math.floor(det.ratingsAverage || 0);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
        <Link to="/" className="hover:text-emerald-600 transition">Home</Link>
        <i className="fa-solid fa-chevron-right text-[10px]"></i>
        <Link to="/Product" className="hover:text-emerald-600 transition">Products</Link>
        <i className="fa-solid fa-chevron-right text-[10px]"></i>
        <span className="text-slate-800 font-semibold truncate max-w-xs">{det.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm">
        {/* Left Column: Image Gallery & Swiper */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-100">
            <img
              src={det.images?.[selectedImgIndex] || det.imageCover}
              alt={det.title}
              className="w-full h-full object-cover object-center transition-all duration-300"
            />
            {det.category?.name && (
              <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                {det.category.name}
              </span>
            )}
          </div>

          {/* Thumbnail Gallery Swiper */}
          {det.images && det.images.length > 1 && (
            <Swiper slidesPerView={4} spaceBetween={12} className="py-2">
              {det.images.map((imgUrl, idx) => (
                <SwiperSlide key={idx}>
                  <button
                    onClick={() => setSelectedImgIndex(idx)}
                    className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImgIndex === idx
                        ? 'border-emerald-600 ring-2 ring-emerald-100 shadow-xs scale-102'
                        : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Product ${idx}`} className="w-full h-full object-cover" />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        {/* Right Column: Product Specs & Purchase Options */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                {det.brand?.name || 'Fresh Market Selection'}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <i className="fa-solid fa-[#10b981] fa-circle-check text-emerald-500"></i>
                <span>In Stock & Ready to Ship</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {det.title}
            </h1>

            {/* Rating Breakdown */}
            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-400 gap-1 text-sm">
                {Array.from({ length: 5 }, (_, i) => (
                  <i
                    key={i}
                    className={`fa-solid fa-star ${
                      i < rating ? 'text-amber-400' : 'text-slate-200'
                    }`}
                  ></i>
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded-md">
                {det.ratingsAverage} / 5.0
              </span>
              <span className="text-xs text-slate-400">• Verified Customer Reviews</span>
            </div>

            {/* Price Banner */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-black text-slate-900">
                EGP {det.price?.toLocaleString()}
              </span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                Includes Tax
              </span>
            </div>

            {/* Description */}
            <div className="border-t border-b border-slate-100 py-4 my-4">
              <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Description</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {det.description}
              </p>
            </div>

            {/* Feature Perks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 text-xs">
                <i className="fa-solid fa-truck-fast text-emerald-600 text-base"></i>
                <div>
                  <div className="font-bold">Fast Delivery</div>
                  <div className="text-[10px] text-slate-400">Within 24 hours</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 text-xs">
                <i className="fa-solid fa-rotate-left text-emerald-600 text-base"></i>
                <div>
                  <div className="font-bold">30 Days Return</div>
                  <div className="text-[10px] text-slate-400">Hassle free policy</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 text-xs">
                <i className="fa-solid fa-shield-halved text-emerald-600 text-base"></i>
                <div>
                  <div className="font-bold">100% Organic</div>
                  <div className="text-[10px] text-slate-400">Certified farm fresh</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <button
              onClick={() => addToCart(id)}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm px-6 py-4 rounded-2xl shadow-md hover:shadow-emerald-200 transition-all duration-200"
            >
              <i className="fa-solid fa-cart-shopping text-base"></i>
              Add to Shopping Cart
            </button>

            <button
              onClick={handleWishClick}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 font-semibold text-sm px-5 py-4 rounded-2xl border transition-all duration-200 ${
                isWishlisted
                  ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <i className={`fa-solid fa-heart ${isWishlisted ? 'text-red-500' : 'text-slate-400'}`}></i>
              <span>{isWishlisted ? 'Wishlisted' : 'Save to Wishlist'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

