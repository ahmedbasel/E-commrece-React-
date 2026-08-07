import React from 'react'
import useCatg from '../../Hooks/useCatg'
import Loader from '../Loader/Loader';

export default function Categories() {
  let {data,isLoading}=useCatg()
  console.log(data);
  
  return <>
  
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  
  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-12 after:h-1 after:bg-green-600 after:rounded-full">
    Categories
  </h1>

  {!isLoading ? (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
      {data?.map((item, index) => (
        <div 
          key={item._id || item.id || index}
          className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col"
        >
          
          <div className="overflow-hidden bg-gray-50 h-44 sm:h-52 w-full">
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src={item.image}
              alt={item.name || "category"}
            />
          </div>

          
          <div className="p-3 sm:p-4 text-center mt-auto border-t border-gray-50 bg-white">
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
