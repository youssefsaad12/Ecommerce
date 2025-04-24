import React, { useState } from 'react'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react'
import { AuthContext } from '../context/Authcontext'
import { jwtDecode } from 'jwt-decode'
export default function Login() {
  let [msg, setmsg] = useState(null)
  let [msg2, setmsg2] = useState(null)
  let [msg3, setmsg3] = useState(false)
  const navigate2=  useNavigate()
  const {setToken}= useContext(AuthContext)

  async function login(values) {
    setmsg(null)
    setmsg2(null)
    setmsg3(true)
    try {
      const res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', values)
      console.log(res);
      setmsg2(res.data.message)
      setToken(res.data.token)
      localStorage.setItem('token',res.data.token)
      jwtDecode(res.data.token)
      setTimeout(() => {
        navigate2('/')
        
      }, 1000);

    } catch (error) {
      setmsg(error.response.data.message)
    }finally{
      setmsg3(false)
    }
  }


  const formik = useFormik({
    initialValues: {
      "email": "",
      "password": "",
    },
    onSubmit: login,
    validate: function (values) {
      let errors = {}
    const passregex = /^[A-z0-9_]{6,20}$/
    
      if (values.email.includes('@') == false || values.email.includes('.') == false) {
        errors.email = 'please enter a vaild email'
      }
      if (passregex.test(values.password) == false) {
        errors.password = 'please enter a vaild password'
      }
      return errors

    }
  })




  return <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto py-6">
    <div className="relative z-0 w-full mb-5 group">
      <input onBlur={formik.handleBlur} onChange={formik.handleChange} type='email' name="email" id="email" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">E-mail</label>
    </div>
    {formik.errors.email && formik.touched.email ? <div className="p-4 mb-4 text-sm  rounded-lg  bg-red-500 text-white" role="alert">
      <span className="font-medium">Danger alert!</span> {formik.errors.email}
    </div> : null}
    <div className="relative z-0 w-full mb-5 group">
      <input onBlur={formik.handleBlur} onChange={formik.handleChange} type="password" name="password" id="password" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
      <label htmlFor="password" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
    </div>
    <div className="mb-5 text-right">
        <a href="/forgot-password" className="text-sm text-green-500 hover:underline">
          Forgot Password?
        </a>
      </div>
    {formik.errors.password && formik.touched.password ? <div className="p-4 mb-4 text-sm  rounded-lg  bg-red-500 text-white" role="alert">
      <span className="font-medium">Danger alert!</span> {formik.errors.password}
    </div> : null}
    {msg3?<button type="submit" className="text-white bg-blue-700  hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Loading...</button>:
        <button type="submit" className="text-white bg-blue-700  hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login</button>}
    {msg?<div className="p-4 mt-2 mb-4 text-sm  rounded-lg  bg-red-500 text-white" role="alert">
      <span className="font-medium">{msg}</span> 
    </div>:<div>{msg2}</div>}
 

  </form>


}
