import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import React from 'react'
import toast from "react-hot-toast";
import { usercontext } from "./Usercontext";


 export let cartcontext= createContext()


 
 
 export default function CartcontextProvider({children}) {

    let{islogin}= useContext(usercontext)
  const [cartitem, setCartitem] = useState(null)
  const [wishlistitem, setWishlistitem] = useState([]);
    let headers={
        token:localStorage.getItem('token')
    }


    
    async function getaddress() {

        let res=await axios.get(`https://ecommerce.routemisr.com/api/v1/addresses`,{
            headers:{
                token:localStorage.getItem('token')
            }
        })
        return res
        
        
    }

      async function Checkout(shippingAddress){

        if(localStorage.getItem('token')){
        try{

            let {data}=await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartitem.data._id}?url=http://localhost:5173/`,{
                shippingAddress
            },{
                headers
            })
           
          
            // console.log(data);
            
            return data

        }catch(err){
            console.log(err);
            
        }
        }else{
            console.log('please login first');
            toast.error('please login first')
        }
      

     }
      async function cashorder(shippingAddress){

        if(localStorage.getItem('token')){
        try{

            let {data}=await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${cartitem.data._id}`,{
                shippingAddress
            },{
                headers
            })
           
          
            // console.log(data);
            
            return data

        }catch(err){
            console.log(err);
            
        }
        }else{
            console.log('please login first');
            toast.error('please login first')
        }
      

     }
     async function addtocart(productId){

        if(localStorage.getItem('token')){
        try{

            let {data}=await axios.post(`https://ecommerce.routemisr.com/api/v1/cart`,{
                productId:productId
            },{
                headers
            })
           
            setCartitem(data)
            // console.log(data);
            toast.success("Product added successfully to your cart")
            return data

        }catch(err){
            console.log(err);
            
        }
        }else{
            console.log('please login first');
            toast.error('please login first')
        }
      

     }
     async function addtowihslist(productId){

  if(localStorage.getItem('token')){
    try{

      let {data}=await axios.post(
        `https://ecommerce.routemisr.com/api/v1/wishlist`,
        {
          productId: productId
        },
        {
          headers
        }
      )

      await getuserWishlist();

      toast.success("Product added successfully to your Wishlist");

      return data;

    }catch(err){
      console.log(err);
    }
  }
}


 async function updatecount(ProID,count) {
    let {data}=await axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${ProID}`,{
      count:count
    },{
      headers:{
        token:localStorage.getItem('token')
      }
    })
    setCartitem(data)
    return data
  }

   async function deleteProduct(ID) {
    let {data}=await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${ID}`,{
      headers:{
        token:localStorage.getItem('token')
      }
    })
    setCartitem(data)
    return data
  }

  async function deletePRoformlist(ID) {
    let res=await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${ID}`,{
      headers:{
        token:localStorage.getItem('token')
      }
    })
    setWishlistitem(res)
    return res
  }


     async function getusercart() {
        if(localStorage.getItem('token')){

            let {data}=await axios.get(`https://ecommerce.routemisr.com/api/v1/cart`,{
                headers
            })
            setCartitem(data)
            return data

        }else{
             console.log('please login first');
        }
     }

          async function getuserWishlist() {
        if(localStorage.getItem('token')){

            let {data}=await axios.get(`https://ecommerce.routemisr.com/api/v1/wishlist`,{
                headers
            })
            
            setWishlistitem(data)
            return data

        }else{
             console.log('please login first');
        }
     }


    useEffect(()=>{
          if (islogin) {
            getusercart(),
            getuserWishlist()
          }
      
    },[islogin])


   return <cartcontext.Provider value={{Checkout,cashorder,getaddress,deletePRoformlist,wishlistitem,getuserWishlist,addtowihslist,addtocart,cartitem,setCartitem,getusercart,updatecount,deleteProduct}}>

    {children}
   </cartcontext.Provider>
 }
