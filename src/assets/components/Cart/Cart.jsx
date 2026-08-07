import React, { useContext, useEffect, useState } from 'react'
import { cartcontext } from '../../Context/Cartcontext'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Cart() {

 let {getusercart,updatecount,deleteProduct} = useContext(cartcontext)

 const [cartdata, setCartdata] = useState(null)


 
  async function getdata() {
    let res=await getusercart()
    console.log(res);
    setCartdata(res.data)
  }
 async function updateCart(ProID,count) {
    let res=await updatecount(ProID,count)
    console.log(res);
    setCartdata(res.data)
  }
async function deletePRO(PID) {
    let res=await deleteProduct(PID)
    console.log(res);
    setCartdata(res.data)
  }


  async function clearcart() {

    let res=await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart`,{
      headers:{
        token:localStorage.getItem('token')
      }
    })
    getdata()
  }

 
    useEffect(()=>{
      getdata()
      
    },[])
  return<>


   {cartdata?.products?.length > 0 ? (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
      Shopping Cart
    </h1>

    
    <div className="relative overflow-x-auto shadow-sm sm:rounded-xl border border-gray-100">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
          <tr>
            <th scope="col" className="px-6 py-4">Image</th>
            <th scope="col" className="px-6 py-4">Product</th>
            <th scope="col" className="px-6 py-4">Qty</th>
            <th scope="col" className="px-6 py-4">Price</th>
            <th scope="col" className="px-6 py-4">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {cartdata.products.map((pro) => (
            <tr key={pro.product.id} className="bg-white hover:bg-gray-50 transition-colors">
              <td className="p-4 w-24 sm:w-32">
                <img
                  src={pro.product.imageCover}
                  className="w-full h-20 sm:h-24 object-contain rounded-lg"
                  alt={pro.product.title}
                />
              </td>

              <td className="px-6 py-4 font-semibold text-gray-900 max-w-xs">
                <p className="line-clamp-2">{pro.product.title}</p>
              </td>

              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <button
                    disabled={pro.count <= 1}
                    onClick={() => updateCart(pro.product.id, pro.count - 1)}
                    className="inline-flex items-center justify-center p-1 text-sm font-medium h-7 w-7 text-gray-500 bg-white border border-gray-300 rounded-full hover:bg-gray-100 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    type="button"
                  >
                    <i className="fa-solid fa-minus text-xs"></i>
                  </button>

                  <span className="w-8 text-center font-semibold text-gray-800">
                    {pro.count}
                  </span>

                  <button
                    onClick={() => updateCart(pro.product.id, pro.count + 1)}
                    className="inline-flex items-center justify-center p-1 text-sm font-medium h-7 w-7 text-gray-500 bg-white border border-gray-300 rounded-full hover:bg-gray-100 active:scale-95 transition"
                    type="button"
                  >
                    <i className="fa-solid fa-plus text-xs"></i>
                  </button>
                </div>
              </td>

              <td className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">
                {pro.price} EGP
              </td>

              <td className="px-6 py-4 whitespace-nowrap">
                <button
                  onClick={() => deletePRO(pro.product.id)}
                  className="inline-flex items-center gap-1.5 font-medium text-red-600 hover:text-red-700 hover:underline transition"
                >
                  <i className="fa-regular fa-trash-can text-sm"></i>
                  <span>Remove</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50 border border-gray-200 p-6 rounded-xl mt-6 shadow-sm">
      <div className="flex items-baseline gap-2">
        <span className="text-gray-600 text-lg font-medium">Total Cart Price:</span>
        <span className="text-2xl font-extrabold text-green-600">
          {cartdata.totalCartPrice} EGP
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 w-full md:w-auto">
        <button
          onClick={() => clearcart()}
          className="px-4 py-2.5 text-sm font-semibold text-red-600 border border-red-300 hover:bg-red-50 rounded-lg transition active:scale-95 flex items-center gap-2"
        >
          <i className="fa-regular fa-trash-can"></i>
          Clear Cart
        </button>

        <Link
          to="/cashorder"
          className="bg-green-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition active:scale-95 text-center"
        >
          Cash Order
        </Link>

        <Link
          to="/Checkout"
          className="bg-green-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition active:scale-95 text-center"
        >
          Online Checkout
        </Link>
      </div>
    </div>
  </div>
) : (
  
  <div className="min-h-[60vh] flex flex-col items-center justify-center py-16 px-4 text-center">
    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
      <i className="fa-solid fa-cart-shopping text-4xl text-gray-400"></i>
    </div>

    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
      Your Cart is Empty
    </h2>

    <p className="text-gray-500 mb-6 max-w-md">
      Looks like you haven't added any products to your cart yet.
    </p>

    <Link
      to="/"
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition shadow-md hover:shadow-lg active:scale-95"
    >
      Continue Shopping
    </Link>
  </div>
)}
   









  



  </>
}
