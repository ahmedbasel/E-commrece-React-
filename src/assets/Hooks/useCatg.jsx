import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function useCatg() {

    function getCategories(){
        return axios.get(`https://ecommerce.routemisr.com/api/v1/categories`)
    }

    let res=useQuery({
     queryKey:['categories'],
     queryFn:getCategories,
     select:(data)=> data?.data.data,
  
    })
    
    


  return res
}