import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Cartcontext } from "../context/Cartcontext";
import Loader from "../Loader/Loader";

export default function AllOrders() {
  const { userId } = useContext(Cartcontext);
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function getAllOrders(uid) {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${uid}`
      );
      setAllOrders(res.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (userId) {
      getAllOrders(userId);
    }
  }, [userId]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-5 gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Purchase History
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Your Orders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track your past and current order history with FreshCart.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 rounded-xl shadow-xs transition"
        >
          <i className="fa-solid fa-cart-shopping"></i>
          <span>Continue Shopping</span>
        </Link>
      </div>

      {allOrders.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-xs my-8">
          <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            <i className="fa-solid fa-receipt"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">No Past Orders Found</h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            You haven't placed any orders yet. Start exploring our organic catalog to place your first order!
          </p>
          <Link
            to="/Product"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-md transition"
          >
            <span>Start Shopping Now</span>
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>
      ) : (
        /* Orders List */
        <div className="space-y-6">
          {allOrders.map((order) => (
            <div
              key={order._id}
              className="bg-white border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-xs space-y-4 hover:shadow-md transition-all"
            >
              {/* Order Top Meta Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-extrabold text-slate-900 text-base">
                      Order #{order._id.slice(-8).toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-400 break-all">({order._id})</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Payment Method: <span className="font-semibold uppercase text-slate-700">{order.paymentMethodType}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {order.isPaid ? (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <i className="fa-solid fa-circle-check text-[10px]"></i> Paid
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <i className="fa-solid fa-clock text-[10px]"></i> Pending Payment
                    </span>
                  )}
                  {order.isDelivered ? (
                    <span className="text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
                      Delivered
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                      Processing
                    </span>
                  )}
                </div>
              </div>

              {/* Cart Items Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs font-semibold uppercase text-slate-400 bg-slate-50">
                      <th className="p-3 rounded-l-xl">Product</th>
                      <th className="p-3 text-center">Quantity</th>
                      <th className="p-3 text-right">Unit Price</th>
                      <th className="p-3 text-right rounded-r-xl">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {order.cartItems?.map((prod, idx) => (
                      <tr key={`${order._id}-${idx}`} className="hover:bg-slate-50/50">
                        <td className="p-3 flex items-center gap-3 font-medium text-slate-900">
                          <img
                            src={prod.product.imageCover}
                            alt={prod.product.title}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                          />
                          <span className="line-clamp-1">{prod.product.title}</span>
                        </td>
                        <td className="p-3 text-center font-bold text-slate-800">
                          {prod.count}
                        </td>
                        <td className="p-3 text-right font-medium">
                          EGP {prod.price?.toLocaleString()}
                        </td>
                        <td className="p-3 text-right font-extrabold text-slate-900">
                          EGP {(prod.count * prod.price)?.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Order Footer Total */}
              <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-sm">
                <span className="text-slate-500 font-medium">Total Order Price</span>
                <span className="text-xl font-black text-emerald-600">
                  EGP {order.totalOrderPrice?.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

    
  
