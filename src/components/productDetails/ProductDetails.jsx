import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
// import Swiper from 'swiper'
import { SwiperSlide, Swiper } from 'swiper/react'
import { Cartcontext } from '../context/Cartcontext'

export default function ProductDetails() {
 const{addToCart}= useContext(Cartcontext)

  const x = useParams()
  let [det, setDet] = useState()

  async function getDetails() {
    const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${x.id}`)
    setDet(data.data)


  }
  let rating = Math.floor(det?.ratingsAverage)
  useEffect(() => {
    getDetails()
  }, [])

  return <>
   
    <div className="container my-5 py-5">
    <div className='grid grid-cols-6 items-center ms-5'>
      <div className='col-span-2'>
        <Swiper>
          {det?.images.map((linka) => {
            return <>
              <SwiperSlide className='h-[150px]' ><img src={linka} alt="" /></SwiperSlide>
            </>
          })}
        </Swiper>
      </div>
      <div className="col-span-2 items-center  ">
        <h2>{det?.title}</h2>
        <p>{det?.description}</p>
        <div className='flex  items-center'>
          {Array.from({ length: rating }, () => {
            return <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
              <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
            </svg>
          })}
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-sm light:bg-blue-200 light:text-blue-800 ms-3">{det?.ratingsAverage}</span>
          <div />
        </div>
        <p>{det?.price + '$'}</p>
        <button onClick={()=>addToCart(x.id)} className="text-white cursor-pointer  w-full bg-green-700 hover:bg-green-800 focus:ring-4  font-medium rounded-lg text-sm px-4 py-2.5 text-center ">Add to cart</button>
      </div>

    </div>
    </div>
   
  </>
}
