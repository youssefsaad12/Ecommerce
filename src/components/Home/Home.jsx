import React, { useState } from 'react';
import Productcard from '../Productcard/Productcard';
import axios from 'axios';
import Loader from './../Loader/Loader';
import { useQuery } from 'react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import slider1 from './../../assets/images/slider-image-1.jpeg';
import slider2 from './../../assets/images/slider-2.jpeg';
import slider3 from './../../assets/images/banner-4.jpeg';
import img2 from './../../assets/images/img2.jpeg';
import img3 from './../../assets/images/img3.jpeg';

import useCategories from '../../hooks/useCategories';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  async function getproducts() {
    return axios.get('https://ecommerce.routemisr.com/api/v1/products');
  }

  const { data, isLoading } = useQuery({
    queryKey: "allProducts",
    queryFn: getproducts
  });

  const { cat } = useCategories();
  const allProductsData = data?.data.data || [];

  const filteredProducts = allProductsData.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Main Swiper Hero */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900 group">
          <Swiper
            className="h-72 sm:h-96 lg:h-full lg:min-h-[420px] w-full"
            grabCursor={true}
            loop={true}
            autoplay={{ delay: 3500 }}
          >
            <SwiperSlide className="relative !h-full">
              <img
                className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
                src={slider1}
                alt="Fresh Organic Produce"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/40 to-transparent flex flex-col justify-center p-8 sm:p-12 text-white">
                <span className="bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit mb-3 shadow-xs">
                  🔥 Special Deals
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2 leading-tight">
                  Fresh & Organic <br /> Delivered to Your Door
                </h1>
                <p className="text-slate-200 text-sm sm:text-base mb-6 max-w-md hidden sm:block">
                  Hand-picked farm fresh fruits, vegetables, and daily pantry essentials at unbeatable prices.
                </p>
                <a href="#products-grid" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3 rounded-xl w-fit shadow-md transition-all">
                  Shop Now <i className="fa-solid fa-arrow-right text-xs"></i>
                </a>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative !h-full">
              <img
                className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
                src={slider2}
                alt="Healthy Snacks"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/40 to-transparent flex flex-col justify-center p-8 sm:p-12 text-white">
                <span className="bg-amber-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit mb-3 shadow-xs">
                  ⚡ Limited Stock
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2 leading-tight">
                  Healthy Food Choices <br /> For Your Family
                </h2>
                <p className="text-slate-200 text-sm sm:text-base mb-6 max-w-md hidden sm:block">
                  Up to 40% discount on selected organic dairy, snacks, and juices.
                </p>
                <a href="#products-grid" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3 rounded-xl w-fit shadow-md transition-all">
                  Explore Deals <i className="fa-solid fa-arrow-right text-xs"></i>
                </a>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative !h-full">
              <img
                className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
                src={slider3}
                alt="Fresh Bakery"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/40 to-transparent flex flex-col justify-center p-8 sm:p-12 text-white">
                <span className="bg-sky-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit mb-3 shadow-xs">
                  ✨ Daily Harvest
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2 leading-tight">
                  Quality Guaranteed <br /> 100% Certified Organic
                </h2>
                <p className="text-slate-200 text-sm sm:text-base mb-6 max-w-md hidden sm:block">
                  Straight from local eco-farms directly to your kitchen table.
                </p>
                <a href="#products-grid" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3 rounded-xl w-fit shadow-md transition-all">
                  Browse Harvest <i className="fa-solid fa-arrow-right text-xs"></i>
                </a>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        {/* Promo Side Banners */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200 group h-full min-h-[140px]">
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src={img2}
              alt="Grocery Promo 1"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent p-4 flex flex-col justify-end text-white">
              <span className="text-xs font-bold text-amber-300 uppercase">Fast Delivery</span>
              <h3 className="text-sm sm:text-base font-bold">Same Day Shipping</h3>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200 group h-full min-h-[140px]">
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src={img3}
              alt="Grocery Promo 2"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent p-4 flex flex-col justify-end text-white">
              <span className="text-xs font-bold text-emerald-300 uppercase">Fresh Deals</span>
              <h3 className="text-sm sm:text-base font-bold">Organic Vegetables</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Category Carousel Section */}
      {cat?.data?.data && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Shop by Category</h2>
              <p className="text-xs text-slate-500">Explore top quality grocery categories</p>
            </div>
          </div>

          <Swiper
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 12 },
              640: { slidesPerView: 3, spaceBetween: 16 },
              768: { slidesPerView: 4, spaceBetween: 16 },
              1024: { slidesPerView: 6, spaceBetween: 20 },
            }}
            grabCursor={true}
          >
            {cat.data.data.map((category) => (
              <SwiperSlide key={category._id}>
                <div className="group bg-white border border-slate-200/80 rounded-2xl p-3 shadow-2xs hover:shadow-lg hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300 text-center cursor-pointer">
                  <div className="w-full aspect-square rounded-xl overflow-hidden mb-3 bg-slate-100">
                    <img
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      src={category.image}
                      alt={category.name}
                    />
                  </div>
                  <h3 className="font-semibold text-slate-800 text-sm truncate group-hover:text-emerald-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )}

      {/* Products Grid Section */}
      <section id="products-grid" className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Our Collection</span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Popular Products</h2>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition shadow-2xs"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <Loader />
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((prod) => (
              <Productcard product={prod} key={prod._id} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl p-8 max-w-md mx-auto">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 text-2xl">
              <i className="fa-solid fa-box-open"></i>
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-1">No products found</h3>
            <p className="text-slate-500 text-xs mb-4">Try searching for another keyword or clear your search query.</p>
            <button
              onClick={() => setSearchTerm('')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 transition"
            >
              Reset Search
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

