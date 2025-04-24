import React, { useContext, useEffect } from 'react'
import { Cartcontext } from '../context/Cartcontext'
export default function Wishlist() {
  const { displayWish, WishItems,addToCart,deleteWish } = useContext(Cartcontext)
  useEffect(() => {
    displayWish()
  })


  return <>
    <div className="container mx-auto ">
      {WishItems?<div className='grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-2 mb-2'>
        {WishItems.map((item) => <div>
          <div className=" bg-white border border-gray-200 rounded-lg shadow-sm light:bg-gray-800 light:border-gray-700">
            <img className="p-8 rounded-t-lg " src={item.imageCover} alt="product image" />
          <div className="px-5 pb-5">
            <div>
              <h5 className="text-xl font-semibold tracking-tight text-gray-900 light:text-white">{item.title}</h5>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold text-green-600 py-1 light:text-white">${item.price}</span>
            </div>
            <div>
            <button onClick={()=>addToCart(item.id)} className="text-white cursor-pointer mt-1  w-full bg-green-700 hover:bg-green-800 focus:ring-4  font-medium rounded-lg text-sm px-4 py-2.5 text-center ">Add to cart</button>
            <button onClick={()=>deleteWish(item.id)} className="text-white cursor-pointer mt-1  w-full bg-red-700 hover:bg-red-800 focus:ring-4  font-medium rounded-lg text-sm px-4 py-2.5 text-center ">Delete</button>
            </div>
          </div >
          </div>
        </div>)}
      </div>:<Loader/>}
      
    </div>


   
  </>


}
