import axios from 'axios'
import React, { useContext, useEffect ,useState} from 'react'
import { useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Relatedproduct from '../Relatedproduct/Relatedproduct';
import { cartcontext } from '../../Context/Cartcontext';

export default function ProductDeatlis() {

let {id} =useParams()

let {addtocart}=useContext(cartcontext)
  const [productDET, setProductDET] = useState({})
  const [relatedProducts, setRelatedProducts] = useState([]);
  
 async function getprodcutDET(id){

  let {data}= await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)

  console.log(data);
  setProductDET(data.data)
  
  

 
  
 }

 async function getRelatedPRO(){

  let {data}= await axios.get(`https://ecommerce.routemisr.com/api/v1/products`)

  console.log(data);
  setRelatedProducts(data.data)
  
  
 }


 useEffect(()=>{
  getprodcutDET(id)

  getRelatedPRO()
  
 },[id])
    
  return<>



<div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
  
  <div className="flex flex-col md:flex-row gap-5 md:gap-8 lg:gap-12 p-3.5 sm:p-6 md:p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
    
    <div className="w-full md:w-1/2 lg:w-5/12 bg-gray-50 rounded-xl p-2 sm:p-4 flex items-center justify-center border border-gray-100 overflow-hidden">
      <Swiper slidesPerView={1} spaceBetween={10} className="w-full rounded-lg">
        {productDET?.images?.map((image, i) => (
          <SwiperSlide key={i}>
            <img
              src={image}
              className="w-full h-56 sm:h-72 md:h-[380px] object-contain mx-auto"
              alt={productDET?.title || "product"}
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

    <div className="w-full md:w-1/2 lg:w-7/12 flex flex-col justify-between items-start">
      <div className="w-full">
        
        {/* Category & Rating Bar */}
        <div className="flex items-center justify-between gap-2 mb-2">
          {productDET?.category?.name && (
            <span className="inline-block bg-green-50 text-green-700 text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full tracking-wide">
              {productDET.category?.name}
            </span>
          )}

          {productDET?.ratingsAverage && (
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-md border border-yellow-100">
              <i className="fas fa-star text-yellow-400 text-xs"></i>
              <span className="text-xs font-bold text-gray-700">
                {productDET.ratingsAverage}
              </span>
            </div>
          )}
        </div>

        <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
          {productDET?.title}
        </h1>

        <div className="mt-2.5 sm:mt-4 mb-2 sm:mb-3 flex items-baseline gap-1.5">
          <span className="text-xl sm:text-2xl md:text-3xl font-extrabold text-green-600">
            {productDET?.price}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-gray-500">EGP</span>
        </div>

        <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed my-3 sm:my-4 border-t border-b border-gray-100 py-3 sm:py-4 w-full">
          {productDET?.description}
        </p>
      </div>

      <button 
        onClick={() => addtocart(productDET.id)} 
        className="w-full md:w-auto min-w-[200px] mt-2 rounded-xl text-white bg-green-600 hover:bg-green-700 active:scale-[0.98] py-3 sm:py-3.5 px-6 font-semibold shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
        type="button"
      >
        <i className="fa-solid fa-cart-plus"></i>
        <span>Add To Cart</span>
      </button>

    </div>
  </div>

  <div className="mt-10 sm:mt-16">
    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-6 sm:mb-8 relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-12 after:h-1 after:bg-green-600 after:rounded-full">
      Related Products
    </h2>

    <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1.5 sm:gap-4">
      {relatedProducts
        ?.filter(
          (pro) =>
            pro.category?._id === productDET?.category?._id &&
            pro._id !== productDET?._id
        )
        .slice(0, 5)
        .map((pro) => (
          <Relatedproduct key={pro._id || pro.id} pro={pro} />
        ))}
    </div>
  </div>

</div>


  </>
}
