import { useQuery } from '@tanstack/react-query';
import axios, { all } from 'axios';
import React, { useEffect, useState } from 'react'
import Recentprodcut from '../Recentprodcut/Recentprodcut';
import Loader from '../Loader/Loader';
import useProducts from '../../Hooks/Useproducts';
import Allproduct from '../Allproduct/Allproduct';

export default function Product() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [priceLT, setPriceLT] = useState("");
  const [priceGT, setPriceGT] = useState("");

  const limit = 12;

  function getAllProducts(priceLT, priceGT) {
    return axios.get("https://ecommerce.routemisr.com/api/v1/products", {
      params: {
        limit: 150,
        ...(priceGT && { "price[gte]": priceGT }),
        ...(priceLT && { "price[lte]": priceLT }),
      },
    });
  }

  const { data, isLoading } = useQuery({
    queryKey: ["AllProducts", priceLT, priceGT],
    queryFn: () => getAllProducts(priceLT, priceGT),
  });

  const allProducts = data?.data?.data || [];

  const filteredProducts = allProducts.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()) 
  );

  const totalPage = Math.ceil(filteredProducts.length / limit);

  const start = (page - 1) * limit; 
  const end = start + limit; 

  
                                               
  const currentProducts = filteredProducts.slice(start, end); 

  const pages = Array.from(
    { length: totalPage },
    (_, i) => i + 1
  );

  useEffect(() => {
    setPage(1);
  }, [search, priceLT, priceGT]);

  function nextpage() {
    if (page < totalPage) {
      setPage((prev) => prev + 1);
    }
  }

  function prevpage() {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  }

 


  return<>
  
  <div className="">

    
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-12 after:h-1 after:bg-green-600 after:rounded-full">
   All Prodcut
  </h1>
  
<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3.5 sm:p-6 mb-6 sm:mb-8">
  <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3.5 sm:gap-5">
    
    {/* Search Input */}
    <div className="relative w-full lg:flex-1">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeWidth="2"
            d="m21 21-4.35-4.35m0 0A7 7 0 1 0 6.7 6.7a7 7 0 0 0 9.95 9.95Z"
          />
        </svg>
      </div>

      <input
        type="text"
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="
          w-full
          h-10 sm:h-12
          pl-10 sm:pl-12 pr-4
          rounded-xl
          bg-gray-50
          border border-gray-200
          text-xs sm:text-sm
          text-gray-700
          placeholder:text-gray-400
          outline-none
          transition-all
          duration-300
          focus:bg-white
          focus:border-green-500
          focus:ring-2 sm:focus:ring-4
          focus:ring-green-100
        "
      />
    </div>

    {/* Price Range Filters */}
    <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:gap-4 w-full lg:w-auto">
      
      {/* Min Price */}
      <div className="relative w-full sm:w-44 lg:w-48">
        <span className="
          absolute -top-2 left-2.5
          bg-white px-1.5
          text-[10px] sm:text-xs text-gray-500 font-medium
          z-10 rounded
        ">
          Min Price
        </span>

        <input
          type="number"
          placeholder="Min"
          onChange={(e) => setPriceGT(e.target.value)}
          className="
            w-full
            h-10 sm:h-12
            pl-3 pr-10
            rounded-xl
            border border-gray-200
            bg-white
            text-xs sm:text-sm
            outline-none
            transition
            focus:border-green-500
            focus:ring-2 sm:focus:ring-4
            focus:ring-green-100
          "
        />

        <span className="
          absolute right-3 top-1/2 -translate-y-1/2
          text-gray-400 text-[10px] sm:text-xs font-semibold
          pointer-events-none
        ">
          EGP
        </span>
      </div>

      {/* Max Price */}
      <div className="relative w-full sm:w-44 lg:w-48">
        <span className="
          absolute -top-2 left-2.5
          bg-white px-1.5
          text-[10px] sm:text-xs text-gray-500 font-medium
          z-10 rounded
        ">
          Max Price
        </span>

        <input
          type="number"
          placeholder="Max"
          onChange={(e) => setPriceLT(e.target.value)}
          className="
            w-full
            h-10 sm:h-12
            pl-3 pr-10
            rounded-xl
            border border-gray-200
            bg-white
            text-xs sm:text-sm
            outline-none
            transition
            focus:border-green-500
            focus:ring-2 sm:focus:ring-4
            focus:ring-green-100
          "
        />

        <span className="
          absolute right-3 top-1/2 -translate-y-1/2
          text-gray-400 text-[10px] sm:text-xs font-semibold
          pointer-events-none
        ">
          EGP
        </span>
      </div>

    </div>

    {/* Filter Button */}
    <button
      type="button"
      className="
        w-full lg:w-auto
        h-10 sm:h-12
        px-5 sm:px-7
        rounded-xl
        bg-green-600
        hover:bg-green-700
        active:scale-95
        text-white
        text-xs sm:text-sm
        font-semibold
        flex items-center justify-center gap-2
        transition-all
        duration-200
        shadow-sm
        hover:shadow-md
        whitespace-nowrap
      "
    >
      <svg
        className="w-4 h-4 sm:w-5 sm:h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeWidth="2"
          d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 .8 1.6l-6.8 9.07V19a1 1 0 0 1-.55.9l-4 2A1 1 0 0 1 8 21v-7.33L1.2 4.6A1 1 0 0 1 3 4Z"
        />
      </svg>
      <span>Filter</span>
    </button>

  </div>
</div>


{!isLoading ? (
  <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-1.5 sm:gap-4 p-1.5 sm:p-4">
    {currentProducts.map((product, index) => (
      <Allproduct 
        key={product.id || index} 
        product={product} 
        prevpage={prevpage} 
        nextpage={nextpage} 
        page={page} 
        totalPage={totalPage} 
      />
    ))}
  </div>
) : (
  <div className="flex justify-center py-16 text-center">
    <Loader />
  </div>
)}



  <div className="flex items-center justify-center gap-6 mt-8">


  <button
    onClick={prevpage }
    disabled={page === 1}
    className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium 
               hover:bg-blue-700 transition-all duration-300
               disabled:bg-gray-300 disabled:cursor-not-allowed"
  >
    Previous
  </button>
 <span className="px-4 py-2 rounded-xl bg-gray-900 text-white 
                 font-semibold shadow-md text-sm">
   {page} 
  <span className="text-gray-400 mx-1">of</span> 
  {totalPage}
</span>
  <button
    onClick={nextpage }
    disabled={page === totalPage}
    className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium 
               hover:bg-blue-700 transition-all duration-300
               disabled:bg-gray-300 disabled:cursor-not-allowed"
  >
    Next
  </button>
</div>







  
  </div>
  
  </>
}
