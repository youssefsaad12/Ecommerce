import Home from "./components/Home/Home";
import Categories from "./components/Categories/Categories";
import Product from "./components/Product/Product";
import Cart from "./components/Cart/Cart";
import Login from "./components/Login/Login";
import Error from "./components/Error/Error";
import React from "react";
import { createHashRouter, RouterProvider } from "react-router-dom"
import Layout from "./components/Layout/Layout";
import Register from './components/Register/Register';
import Brands from './components/brands/Brands';
import AuthcontextProvider from "./components/context/Authcontext";
import Guard from "./components/Guard/Guard";
import Guard2 from "./components/Guard2/Gurad2";
import { QueryClient, QueryClientProvider } from "react-query";
import ProductDetails from "./components/productDetails/ProductDetails";
import CartcontextProvider from "./components/context/Cartcontext";
import { Toaster } from "react-hot-toast";
import Wishlist from "./components/Wishlist/Wishlist";
import Order from "./components/Order/Order";
import AllOrders from "./components/AllOrders/AllOrders";
import LastContextProvider from "./components/context/Lastcontext";
import ForgotPassword from "./components/ForgotPass/ForgotPass";
import ResetPass from "./components/ResetPass/ResetPass";
import NewPass from "./components/NewPass/NewPass";

const queryClient = new QueryClient()

const routers = createHashRouter([
    {
        path: '', element: <Layout />, children: [
            // public: anyone can browse the shop
            { index: true, element: <Home /> },
            { path: 'Product', element: <Product /> },
            { path: 'Categories', element: <Categories /> },
            { path: 'details/:id', element: <ProductDetails /> },
            { path: 'brands', element: <Brands /> },
            // need an account
            { path: 'Cart', element: <Guard><Cart /></Guard> },
            { path: 'Wishlist', element: <Guard><Wishlist /></Guard> },
            { path: 'allorders', element: <Guard><AllOrders /></Guard> },
            { path: 'Order', element: <Guard><Order /></Guard> },
            { path: 'Login', element: <Guard2><Login /></Guard2> },
            { path: 'Register', element: <Guard2><Register /></Guard2> },
            { path: '*', element: <Error /> },
            {path: "forgot-password",element:  <Guard2><ForgotPassword /></Guard2>,},
            {path: "reset-password", element: <Guard2><ResetPass /></Guard2>},
            {path: "newPass", element: <Guard2><NewPass /></Guard2>}
        ]
    },

])
export default function App() {
    return <>
        <AuthcontextProvider>
            <CartcontextProvider>
                <LastContextProvider>
                    <QueryClientProvider client={queryClient}>
                        <RouterProvider router={routers} />
                        <div><Toaster /></div>
                    </QueryClientProvider>
                </LastContextProvider>
            </CartcontextProvider>
        </AuthcontextProvider>
    </>
} 