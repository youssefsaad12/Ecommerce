import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cartcontext } from '../context/Cartcontext';

export default function Productcard(props) {
  const { addToCart, addToWishList, checkedWish, deleteWish } = useContext(Cartcontext);
  const { title, imageCover, price, _id, description, ratingsAverage, category } = props.product;
  
  const isWishlisted = checkedWish?.includes(_id);
  const [isInWish, setIsInWish] = useState(isWishlisted);

  useEffect(() => {
    setIsInWish(checkedWish?.includes(_id));
  }, [checkedWish, _id]);

  const handleWishToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!localStorage.getItem('token')) {
      addToWishList(_id); // sends the guest to sign in, then adds it
      return;
    }
    if (isInWish) {
      deleteWish(_id);
      setIsInWish(false);
    } else {
      addToWishList(_id);
      setIsInWish(true);
    }
  };

  return (
    <div className="group relative bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <Link to={`/details/${_id}`} className="block">
        {/* Product Image Container */}
        <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
          <img
            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
            src={imageCover}
            alt={title}
            loading="lazy"
          />
          
          {/* Wishlist Floating Toggle */}
          <button
            onClick={handleWishToggle}
            type="button"
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-sm ${
              isInWish
                ? 'bg-red-500 text-white hover:bg-red-600 scale-105'
                : 'bg-white/80 text-slate-400 hover:text-red-500 hover:bg-white'
            }`}
            title={isInWish ? "Remove from wishlist" : "Add to wishlist"}
          >
            <i className={`fa-solid fa-heart text-sm ${isInWish ? 'animate-bounce' : ''}`}></i>
          </button>

          {/* Category Tag Overlay */}
          {category?.name && (
            <span className="absolute bottom-3 left-3 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md">
              {category.name}
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 text-amber-400 text-xs">
              <i className="fa-solid fa-star"></i>
              <span className="font-semibold text-slate-700">{ratingsAverage}</span>
            </div>
            <span className="text-[11px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">In Stock</span>
          </div>

          <h3 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-emerald-600 transition-colors">
            {title}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>
      </Link>

      {/* Footer: Price & Add to Cart */}
      <div className="p-4 pt-0 flex items-center justify-between gap-2 mt-auto">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 font-medium">Price</span>
          <span className="text-lg font-extrabold text-slate-900">
            EGP {price?.toLocaleString()}
          </span>
        </div>

        <button
          onClick={() => addToCart(_id)}
          type="button"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl shadow-xs hover:shadow-md hover:shadow-emerald-200 transition-all duration-200"
        >
          <i className="fa-solid fa-cart-plus text-sm"></i>
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}

