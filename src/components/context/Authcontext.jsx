import React, { createContext,  useState } from 'react'
import { useEffect } from 'react'


export const AuthContext=createContext()
export default function AuthcontextProvider({children}) {
    let[token,setToken]=useState(null)
    useEffect(()=>{
      setToken(localStorage.getItem('token'))
    },[])
  return (
    <AuthContext.Provider value={{token,setToken}}>
        {children}
    </AuthContext.Provider>
  )
}
