import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import ProductDeatlis from '../ProductDeatlis/ProductDeatlis';
import { Link } from 'react-router-dom';
import { cartcontext } from '../../Context/Cartcontext';
export default function Relatedproduct({pro}) {

 let {addtocart}=useContext(cartcontext)

  return <>
  
<div className="group bg-white rounded-lg sm:rounded-2xl p-1.5 sm:p-4 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full">
      
      {/* Product Details Link */}
      <Link to={`/ProductDeatlis/${pro.id || pro._id}`} className="block flex-1 flex flex-col justify-between">
        
        <div>
          {/* Image Container */}
          <div className="w-full h-28 sm:h-44 rounded-md sm:rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center p-1 sm:p-2 mb-1.5 sm:mb-3">
            <img 
              src={pro.imageCover} 
              alt={pro.title} 
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>

          {/* Category Name */}
          <p className="text-[9px] sm:text-xs font-semibold text-green-700 line-clamp-1 uppercase tracking-wider">
            {pro.category?.name}
          </p>

          {/* Product Title */}
          <h2 className="text-[10px] sm:text-sm font-semibold text-gray-900 line-clamp-1 mt-0.5 sm:mt-1 group-hover:text-green-600 transition-colors">
            {pro.title?.split(' ').slice(0, 2).join(' ')}
          </h2>
        </div>

        {/* Price & Rating */}
        <div className="flex items-center justify-between my-1.5 sm:my-3 pt-1 sm:pt-2 border-t border-gray-50">
          <span className="text-[10px] sm:text-sm font-bold text-gray-900">
            {pro.price} <span className="text-[8px] sm:text-xs font-semibold text-gray-500">EGP</span>
          </span>
          
          <div className="flex items-center gap-0.5 text-[8px] sm:text-xs font-semibold text-gray-700">
            <i className="fas fa-star text-yellow-400 text-[8px] sm:text-xs"></i>
            <span>{pro.ratingsAverage}</span>
          </div>
        </div>

      </Link>

      {/* Add To Cart Button */}
      <button 
        onClick={() => addtocart && addtocart(pro.id || pro._id)} 
        className="w-full rounded-md sm:rounded-xl text-white bg-green-600 hover:bg-green-700 active:scale-95 py-1 sm:py-2 text-[9px] sm:text-sm font-medium shadow-sm transition-all duration-200 mt-auto flex items-center justify-center gap-1"
        type="button"
      >
        <i className="fa-solid fa-cart-plus text-[9px] sm:text-xs"></i>
        <span>Add</span>
      </button>

    </div>
  </>
}
