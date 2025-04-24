import axios from 'axios';
import { Formik, useFormik } from 'formik'
import React, { useContext, useState } from 'react'
import { Cartcontext } from './../context/Cartcontext';
import toast from 'react-hot-toast';
import { Navigate } from 'react-router-dom';
import Cart from './../Cart/Cart';

export default function Order() {
    const { CartId, setNumOfCartItems } = useContext(Cartcontext)
    const [PayMent, setPayMent] = useState()
    function handelsubmit(value) {
        console.log(value);

        if (PayMent == "cashhh") {
            cashorder()
        } else if (PayMent == "visa") {
            visaorder()
        }
    }
    async function cashorder(value) {
        console.log("cashhh");
        try {
            const res = await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${CartId}`, value, {
                headers: {
                    token: localStorage.getItem('token')
                }
            })
            console.log(res);
            if (res.data.status == "success") {
                toast.success("Order Cash Success")
                setNumOfCartItems(0)
                Navigate("/Cart")
            }

        } catch (error) {
            console.log(error, "errrorrro");
        }


    }
    async function visaorder(value) {
        try {
            const res = await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${CartId}?url=${window.location.origin}`, value, {
                headers: {
                    token: localStorage.getItem('token')
                }
            })
            console.log(res);
            window.open(res.data.session.url,'_blank')

        } catch (error) {
            console.log(error, "errrorrro");
        }
    }
    const formik = useFormik({
        initialValues: {
            shippingAddress: {
                "details": "details",
                "phone": "01010800921",
                "city": "Cairo"
            }
        },
        onSubmit: handelsubmit


    })

    return <>
        <div className="container">
            <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto py-6">
                <div className="relative z-0 w-full mb-5 group">
                    <input onChange={(e) => formik.setFieldValue('shippingAddress.details', e.target.value)} type="text" name="details" id="details" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                    <label htmlFor="details" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Details</label>
                </div>

                <div className="relative z-0 w-full mb-5 group">
                    <input onChange={(e) => formik.setFieldValue('shippingAddress.phone', e.target.value)} type='tel' name="phone" id="phone" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                    <label htmlFor="phone" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">phone</label>
                </div>

                <div className="relative z-0 w-full mb-5 group">
                    <input onChange={(e) => formik.setFieldValue('shippingAddress.city', e.target.value)} type="text" name="city" id="city" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                    <label htmlFor="city" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">city</label>
                </div>
                <div className="flex justify-center ">
                    <button onClick={() => cashorder()}
                        className="text-white mx-2  bg-gray-900  focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-4 py-2 transition-all duration-300 hover:scale-105 shadow-md">
                        Cash order
                    </button>
                    <button
                        onClick={() => visaorder()}
                        className="text-white  mx-2  bg-gray-900  focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-4 py-2 transition-all duration-300 hover:scale-105 shadow-md">
                        Visa order
                    </button>
                </div>
            </form>

        </div>
    </>
}
