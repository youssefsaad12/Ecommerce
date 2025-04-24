import React, { useContext, useEffect } from 'react'
import { Cartcontext } from '../context/Cartcontext'
import { Link } from 'react-router-dom'
import Order from '../Order/Order'


export default function Cart() {
  const { getCardItem, allCartitems, updateCardItem, totalPrice, deleteCardItem } = useContext(Cartcontext)
  useEffect(() => {
    getCardItem()
  })
  return <>
    <div className='flex justify-between py-3 px-2'>
      <p>
      total cart price:{totalPrice}
      </p>
      <Link to={"/Order"}>
      <button
      className="text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-4 py-2 transition-all duration-300 hover:scale-105 shadow-md">
      Order now
      </button>
      </Link>
      </div>
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 light:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 light:bg-gray-700 light:text-gray-400">
          <tr>
            <th scope="col" className="px-16 py-3">
              <span className="sr-only">Image</span>
            </th>
            <th scope="col" className="px-6 py-3">
              Product
            </th>
            <th scope="col" className="px-6 py-3">
              Qty
            </th>
            <th scope="col" className="px-6 py-3">
              Price
            </th>
            <th scope="col" className="px-6 py-3">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {allCartitems.length == 0 ? <tr><td className='text-red-500  text-2xl'>Cart is empty</td></tr> : <>{allCartitems?.map((item) => <tr key={item.product.id} className="bg-white border-b light:bg-gray-800 light:border-gray-700 border-gray-200 hover:bg-gray-50 light:hover:bg-gray-600">
            <td className="p-4">
              <img src={item.product.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch" />
            </td>
            <td className="px-6 py-4 font-semibold text-gray-900 light:text-white">
              {item.product.title}
            </td>
            <td className="px-6 py-4">
              <div className="flex items-center">
                <button disabled={item.count == 1} onClick={() => updateCardItem(item.product.id, item.count - 1)} className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 light:bg-gray-800 light:text-gray-400 light:border-gray-600 light:hover:bg-gray-700 light:hover:border-gray-600 light:focus:ring-gray-700" type="button">
                  <span className="sr-only">Quantity button</span>
                  <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
                  </svg>
                </button>
                <div>
                  <span>{item.count}</span>
                </div>
                <button onClick={() => updateCardItem(item.product.id, item.count + 1)} className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 light:bg-gray-800 light:text-gray-400 light:border-gray-600 light:hover:bg-gray-700 light:hover:border-gray-600 light:focus:ring-gray-700" type="button">
                  <span className="sr-only">Quantity button</span>
                  <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
                  </svg>
                </button>
              </div>
            </td>
            <td className="px-6 py-4 font-semibold text-gray-900 light:text-white">
              {`$${item.price}`}
            </td>
            <td className="px-6 py-4">
              <button onClick={() => deleteCardItem(item.product.id)} className="cursor-pointer font-medium text-red-600 light:text-red-500 hover:underline">Remove</button>
            </td>
          </tr>)}</>}




        </tbody>

      </table>
    </div>
  
  </>




}
