import React, { useContext, useEffect, useState } from 'react'
import Productcard from '../Productcard/Productcard';
import axios from 'axios'
import Loader from './../Loader/Loader';
import { useQuery } from 'react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import slider1 from './../../assets/images/Slider1.jpeg';
import slider2 from './../../assets/images/Slider2.jpeg';
import slider3 from './../../assets/images/Slider3.jpeg';
import img2 from './../../assets/images/img2.jpeg';
import img3 from './../../assets/images/img3.jpeg';

import useCategories from '../../hooks/useCategories';
import { Cartcontext } from '../context/Cartcontext';


export default function Home() {


  async function getproducts() {
    return axios.get('https://ecommerce.routemisr.com/api/v1/products')

  }
  const { data, isLoading } = useQuery({
    queryKey: "allProducts",
    queryFn: getproducts
  })

  const { cat, Catloading } = useCategories()
  const allProductsData = data?.data.data
  // const allCatData = cat?.data.data



  return <>

    <div className='position-relative'>
      <div className="m-5 md:flex justify-center items-center gap-4">
        <div className="bg-white border border-gray-300 rounded-xl shadow-lg p-3">
          <Swiper
            className="m-4 w-96 md:w-64 rounded-lg overflow-hidden"
            grabCursor={true}
            loop={true}
          >
            <SwiperSlide>
              <img
                className="w-full rounded-lg "
                src={slider1}
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-full rounded-lg "
                src={slider2}
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-full rounded-lg "
                src={slider3}
                alt=""
              />
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="flex flex-col justify-center items-center md:w-64 gap-3">
          <img
            className="w-full rounded-lg shadow-md border border-gray-300 hover:shadow-xl transition-shadow"
            src={img2}
            alt=""
          />
          <img
            className="w-full rounded-lg shadow-md border border-gray-300 hover:shadow-xl transition-shadow"
            src={img3}
            alt=""
          />
        </div>
      </div>
      <Swiper slidesPerView={6} loop={true}>
        {cat?.data.data.map((cat) =>
          <SwiperSlide key={cat._id}>
            <>
              <div className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-[1.01] p-4 m-3">
                <div className="block">

                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      className="rounded-xl w-full h-60  object-cover transition-transform duration-300 hover:scale-105"
                      src={cat.image}
                      alt="product image"
                    />
                  </div>

                  <div className="px-4 pt-3 pb-2">
                    <h5 className="text-xl font-semibold text-gray-900 truncate text-center">{cat.name}</h5>
                  </div>
                </div>
              </div>
            </>
          </SwiperSlide>
        )}
      </Swiper>
      {isLoading ? <Loader /> :
        <div className="container mx-auto ">
          <div className='grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
            {allProductsData.map((prod) => <Productcard product={prod} key={prod._id} />)}
          </div>
        </div>}</div>



  </>
}
