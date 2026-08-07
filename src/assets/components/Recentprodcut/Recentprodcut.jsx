import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Addtocartmessage from '../Addtocartmessage/Addtocartmessage';
import { Navigate } from 'react-router-dom';
import { cartcontext } from '../../Context/Cartcontext';

export default function Recentprodcut({product}) {



 

  let {addtocart,cartitem,wishlistitem,addtowihslist}=useContext(cartcontext)
  let R=useNavigate()


  

 

  return <>
  




<div className="bg-white rounded-lg sm:rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 overflow-hidden relative group h-full flex flex-col justify-between">
      
      
      <button
        onClick={() => addtowihslist ? addtowihslist(product.id) : addToWishlist(product.id)}
        className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 z-10 bg-white/80 backdrop-blur-sm hover:bg-white w-6 h-6 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-200"
        type="button"
        aria-label="Add to wishlist"
      >
        <i className="fa-solid fa-heart text-red-500 text-[9px] sm:text-sm"></i>
      </button>

      
      <Link to={`/ProductDeatlis/${product.id}`} className="flex-1 flex flex-col">
        
        
        <div className="h-28 sm:h-52 bg-gray-50 flex items-center justify-center overflow-hidden p-1.5 sm:p-4">
          <img
            src={product.imageCover}
            alt={product.title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        
        <div className="p-1.5 sm:p-4 flex-1 flex flex-col justify-between">
          <div>
            <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-wider text-green-600 line-clamp-1">
              {product?.category?.name}
            </p>

            <h2 className="font-semibold text-gray-800 mt-0.5 sm:mt-1 line-clamp-2 text-[10px] sm:text-sm leading-tight sm:leading-snug">
              {product.title?.split(" ").slice(0, 2).join(" ")}
            </h2>
          </div>

          
          <div className="flex flex-wrap items-center justify-between gap-0.5 mt-1.5 sm:mt-3 pt-1 sm:pt-2 border-t border-gray-50">
            <span className="font-extrabold text-[10px] sm:text-base text-gray-900">
              {product.price} <span className="text-[8px] sm:text-xs font-normal text-gray-500">EGP</span>
            </span>

            <div className="flex items-center gap-0.5 bg-yellow-50 px-1 py-0.5 rounded border border-yellow-100">
              <i className="fas fa-star text-yellow-400 text-[8px] sm:text-xs"></i>
              <span className="text-[8px] sm:text-xs font-bold text-gray-700">
                {product.ratingsAverage}
              </span>
            </div>
          </div>
        </div>
      </Link>

      
      <div className="px-1.5 pb-1.5 sm:px-4 sm:pb-4">
        <button
          onClick={() => addtocart ? addtocart(product.id) : addToCart(product.id)}
          className="w-full bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-md sm:rounded-xl py-1 sm:py-2.5 text-[10px] sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2"
          type="button"
        >
          <i className="fa-solid fa-cart-plus text-[9px] sm:text-sm"></i>
          <span className="text-[9px] sm:text-sm">Add</span>
        </button>
      </div>

    </div>








  </>



}
