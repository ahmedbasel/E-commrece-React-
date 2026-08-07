import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function useproducts() {

function getproduct(){
  return axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
}

let res=useQuery({
  queryKey:['recentproduct'],
  queryFn:getproduct,
  select:(data)=> data?.data.data,
  
})


  return res
}
