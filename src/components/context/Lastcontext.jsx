import axios from 'axios'
import React, { createContext, useState } from 'react'

export const Lastcontext=createContext()
export default function LastContextProvider({children}) {
    
   
    const[allProducts,setAllProducts]=useState()

    const[allBrands,setAllBrands]=useState()
   
    
    async function getAllBrands() {
      const res= await axios.get(`https://ecommerce.routemisr.com/api/v1/brands`)
      console.log(res);
      // setId(res.data.data._id)
      setAllBrands(res.data.data);
      
    }
    async function getSpecBrand(id) {
      const res = await axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
      console.log(res)

    }
    async function getProduct() {
      const res= await axios.get("https://ecommerce.routemisr.com/api/v1/products");
      console.log(res)
      setAllProducts(res.data.data);
    }
    



    
  return <>
    <Lastcontext.Provider value={{getAllBrands,allBrands,getSpecBrand,getProduct,allProducts}}>
        {children}
    </Lastcontext.Provider>
  </>
}