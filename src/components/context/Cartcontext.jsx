import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
import Loader from './../Loader/Loader';
import toast from 'react-hot-toast';
import { jwtDecode } from 'jwt-decode';

export const Cartcontext = createContext()
export default function CartcontextProvider({ children }) {
  const [allCartitems, SetCartItems] = useState([])
  const [totalPrice, SettotalPrice] = useState()
  const [numOfCartItems, setNumOfCartItems] = useState()
  const [userId, setUserId] = useState()
  const [CartId, setCartId] = useState()
  const [checkedWish, setcheckedWish] = useState()
  // const [numOfWishItems, setnumOfWishItems] = useState()
  const [WishItems, setWishItems] = useState([])

  // Guests can browse freely. Actions that need an account send them to sign in,
  // remember where they were and what they tried to do, and finish it after login.
  function requireAuth(action) {
    if (localStorage.getItem('token')) return true
    const here = window.location.hash.replace(/^#/, '') || '/'
    sessionStorage.setItem('redirectAfterLogin', here)
    if (action) sessionStorage.setItem('pendingAction', JSON.stringify(action))
    toast('Please sign in or create an account to continue', { icon: '🔒' })
    window.location.hash = '#/Login'
    return false
  }

  // Runs the action a guest tried before signing in (called once a token exists)
  async function runPendingAction() {
    const raw = sessionStorage.getItem('pendingAction')
    if (!raw) return
    sessionStorage.removeItem('pendingAction')
    try {
      const { type, id } = JSON.parse(raw)
      if (type === 'cart') await addToCart(id)
      if (type === 'wish') { await addToWishList(id); await displayWish() }
    } catch { /* ignore a malformed entry */ }
  }

  function resetUserData() {
    SetCartItems([])
    SettotalPrice(0)
    setNumOfCartItems(0)
    setWishItems([])
    setcheckedWish([])
    setCartId(undefined)
    setUserId(undefined)
  }

  async function addToCart(productId) {
    if (!requireAuth({ type: 'cart', id: productId })) return
    try {
      const res = await axios.post("https://ecommerce.routemisr.com/api/v1/cart", { productId }, {
        headers: {
          token: localStorage.getItem('token')
        }
      })
      // console.log(res);
      setNumOfCartItems(res.data.numOfCartItems)
      SettotalPrice(res.data.data.totalCartPrice)

      if (res.data.status == "success") {
        toast.success('Added Successfully !')
      }


    } catch (error) {
      console.log(error, "erreerr");
      toast.error("This didn't work.")


    }

  }
  async function getCardItem() {
    try {
      const res = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: {
          token: localStorage.getItem('token')
        }


      })

      if (res.data.status == "success") {
        SetCartItems(res.data.data.products)
        SettotalPrice(res.data.data.totalCartPrice)
        setNumOfCartItems(res.data.numOfCartItems)
        setCartId(res.data.cartId)
        const decoded=jwtDecode(localStorage.getItem('token'))
        setUserId(decoded.id)




      }



    } catch (err) {
      console.log(err + "errorrrr");
    }
  }
  async function updateCardItem(id, count) {
    try {
      const res = await axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, { count }, {
        headers: {
          token: localStorage.getItem('token')
        }

      })
      console.log(res);



      if (res.data.status == "success") {
        SetCartItems(res.data.data.products)

      }



    } catch (err) {
      console.log(err + "errorrrr");
    }
  }
  async function deleteCardItem(id) {
    try {
      const res = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
        headers: {
          token: localStorage.getItem('token')
        }
      })
      console.log(res);


    } catch (error) {
      console.log(error, "errrorrro");


    }

  }
  async function addToWishList(productId) {
    if (!requireAuth({ type: 'wish', id: productId })) return false
    try {
      const res = await axios.post("https://ecommerce.routemisr.com/api/v1/wishlist", { productId }, {
        headers: {
          token: localStorage.getItem('token')
        }
      })
      if (res.data.status == "success") {
        toast.success('Added Successfully !')
      }
      // setnumOfWishItems(res.data.data)

    } catch (error) {
      console.log(error, "errrorrro");
    }

  }
  async function displayWish() {
    try {
      const res = await axios.get("https://ecommerce.routemisr.com/api/v1/wishlist", {
        headers: {
          token: localStorage.getItem('token')
        }
      })
      // console.log(res);
      if (res.data.status == "success") {
        setWishItems(res.data.data)

      }
      const tempArr = []
      res.data.data.map((item) => tempArr.push(item.id))
      setcheckedWish(tempArr);



    } catch (error) {
      console.log(error, "errrorrro");
    }

  }
  async function deleteWish(id) {
    try {
      const res = await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, {
        headers: {
          token: localStorage.getItem('token')
        }
      })
    } catch (error) {
      console.log(error, "errrorrro");
    }

  }

  async function getSub(id) {
    try {
      const res = await axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
      console.log(res);


    } catch (error) {
      console.log(error + "awa");

    }

  }


  return <>
    <Cartcontext.Provider value={{ addToCart, requireAuth, runPendingAction, resetUserData, userId,CartId, numOfCartItems, deleteWish, WishItems, checkedWish, setNumOfCartItems, displayWish, getSub, getCardItem, addToWishList, allCartitems, updateCardItem, totalPrice, deleteCardItem }}>{children}</Cartcontext.Provider>

  </>


}
