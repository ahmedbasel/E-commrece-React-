import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { cartcontext } from '../../Context/Cartcontext'
import { Link } from 'react-router-dom'

export default function Wishlist() {
 let {getuserWishlist,deletePRoformlist,addtocart} = useContext(cartcontext)
    
    
   const [wishlist, setWishlist] = useState(null)



   async function getdata() {
    let res=await getuserWishlist()
    console.log(res);
    setWishlist(res.data)
   
    
  }

  async function deletproduct(ID) {
    let res=await deletePRoformlist(ID)
    console.log(res);

      
    setWishlist(res.data)
    getdata()


  
    
    
  }

useEffect(()=>{
   
    getdata()
   
    
    
},[])
  return <>
  
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
    My Wishlist
  </h1>

  {wishlist?.length > 0 ? (
    <div>
      
      <div className="hidden md:block overflow-hidden shadow-sm rounded-2xl border border-gray-100 bg-white">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
            <tr>
              <th scope="col" className="px-6 py-4">Image</th>
              <th scope="col" className="px-6 py-4">Product</th>
              <th scope="col" className="px-6 py-4">Price</th>
              <th scope="col" className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {wishlist.map((pro) => (
              <tr
                key={pro.id || pro._id}
                className="bg-white hover:bg-gray-50 transition-colors"
              >
                <td className="p-4 w-28">
                  <img
                    src={pro.imageCover}
                    className="w-full h-20 object-contain rounded-lg"
                    alt={pro.title}
                  />
                </td>

                <td className="px-6 py-4 font-semibold text-gray-900 max-w-xs">
                  <p className="line-clamp-2">{pro.title}</p>
                </td>

                <td className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">
                  {pro.price} EGP
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-4">
                    <button
                      onClick={() => addtocart(pro.id || pro._id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition active:scale-95 flex items-center gap-2 shadow-sm"
                    >
                      <i className="fa-solid fa-cart-plus"></i>
                      <span>Add To Cart</span>
                    </button>

                    <button
                      onClick={() => deletproduct(pro.id || pro._id)}
                      className="inline-flex items-center gap-1.5 font-medium text-red-600 hover:text-red-700 hover:underline transition"
                    >
                      <i className="fa-regular fa-trash-can text-sm"></i>
                      <span>Remove</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {wishlist.map((pro) => (
          <div
            key={pro.id || pro._id}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              
              <div className="w-20 h-20 shrink-0 bg-gray-50 rounded-xl p-2 border border-gray-100 flex items-center justify-center">
                <img
                  src={pro.imageCover}
                  className="w-full h-full object-contain"
                  alt={pro.title}
                />
              </div>

            
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-gray-900 text-sm line-clamp-2 leading-snug">
                  {pro.title}
                </h2>
                <p className="font-bold text-green-600 text-base mt-1">
                  {pro.price} <span className="text-xs text-gray-500 font-medium">EGP</span>
                </p>
              </div>

              
              <button
                onClick={() => deletproduct(pro.id || pro._id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition self-start"
                title="Remove"
              >
                <i className="fa-regular fa-trash-can text-base"></i>
              </button>
            </div>

            
            <button
              onClick={() => addtocart(pro.id || pro._id)}
              className="w-full bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 shadow-sm"
            >
              <i className="fa-solid fa-cart-plus"></i>
              <span>Add To Cart</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  ) : (
  
    <div className="min-h-[50vh] flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-red-50 rounded-full flex items-center justify-center mb-5">
        <i className="fa-regular fa-heart text-3xl sm:text-4xl text-red-400"></i>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
        Your Wishlist is Empty
      </h2>

      <p className="text-gray-500 text-sm sm:text-base mb-6 max-w-md">
        Explore products and save your favorite items here for later!
      </p>

      <Link
        to="/"
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold text-sm sm:text-base transition shadow-sm hover:shadow active:scale-95"
      >
        Continue Shopping
      </Link>
    </div>
  )}
</div>
  </>
}
