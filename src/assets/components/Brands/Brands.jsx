import React from 'react'
import useBrands from '../../Hooks/useBrands'
import Loader from '../Loader/Loader';

export default function Brands() {

let {data,isLoading}=  useBrands()

console.log(data);


  return <>
  
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  
  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-12 after:h-1 after:bg-green-600 after:rounded-full">
    Our Brands
  </h1>

  {!isLoading ? (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
      {data?.map((item, index) => (
        <div 
          key={item._id || item.id || index}
          className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
       
          <div className="bg-gray-50/50 p-4 h-36 sm:h-44 w-full flex items-center justify-center">
            <img
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              src={item.image}
              alt={item.name || "brand"}
            />
          </div>

          
          <div className="p-3 text-center border-t border-gray-50 bg-white">
            <h3 className="font-semibold text-gray-800 text-sm sm:text-base group-hover:text-green-600 transition-colors line-clamp-1">
              {item.name}
            </h3>
          </div>
        </div>
      ))}
    </div>
  ) : (
   
    <div className="min-h-[50vh] flex items-center justify-center py-16">
      <Loader />
    </div>
  )}
</div>
    
  </>


}
