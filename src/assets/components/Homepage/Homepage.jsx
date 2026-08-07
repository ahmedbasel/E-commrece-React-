import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Recentprodcut from '../Recentprodcut/Recentprodcut';
import Loader from '../Loader/Loader';
import Relatedproduct from '../Relatedproduct/Relatedproduct';
import { useQuery } from '@tanstack/react-query';
import useproducts from '../../Hooks/useProducts';

export default function Homepage() {

  
//    const [products, setProducts] = useState([])

//  async function recentPRO(){

//   try{
//   let {data}= await axios.get(`https://ecommerce.routemisr.com/api/v1/products`)

//   console.log(data.data);
//   setProducts(data.data)
//   }catch(err){

//     console.log(err);
    
//   }

  
//   }

//   useEffect(()=>{
//     recentPRO()
//   },[])

let {data,isLoading,isFetching,isError}=useproducts()
// function getproduct(){
//   return axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
// }

// let {data,isLoading,isFetching,isError}=useQuery({
//   queryKey:['recentproduct'],
//   queryFn:getproduct,
//   select:(data)=> data?.data.data
// })
console.log(data);

  return<>
  
  
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-12 after:h-1 after:bg-green-600 after:rounded-full">
   Recent Prodcut
  </h1>
  
 {!isLoading ? (
  <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-1.5 sm:gap-4 p-1.5 sm:p-4">
    {data?.slice(0, 15).map((product, index) => (
      <Recentprodcut key={product.id || index} product={product} />
    ))}
  </div>
) : (
  <div className="flex justify-center py-16 text-center">
    <Loader />
  </div>
)}
  </>
}
