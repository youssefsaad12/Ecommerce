import React, { useContext } from 'react'
import useCategories from '../../hooks/useCategories'
import { Cartcontext } from '../context/Cartcontext'
import Loader from '../Loader/Loader'

export default function Categories() {
  const { cat, Catloading } = useCategories()
 

  return <>
    {cat?
      <div className='grid grid-cols-4'>
      {cat.data.data.map((cat) => {
        return <>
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
      })}

    </div>:<Loader/>
  }
  </>
  
}
