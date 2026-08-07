import React, { useContext, useEffect, useState } from 'react'
import { Formik, useFormik } from 'formik'
import axios from 'axios';
import { cartcontext } from '../../Context/Cartcontext';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup'

export default function Cashorder() {
 let{cashorder,getaddress,getusercart}=  useContext(cartcontext)
   const [data, setData] = useState(null)
   
   let R=useNavigate()

   async function Cash (val){
    console.log("done");
    console.log(val);

    let res=await cashorder(val)
    console.log(res);
    R('/Cashorderdone')
    getusercart()
    

    
  }

       async function getAddress() {

        let res=await getaddress()

        console.log(res);

        setData(res.data?.data)
        
  
        
        
    }

    let validationSchema = yup.object().shape({
              details:yup.string().required('please enter your email'),
              phone:yup.string().required('please enter your email'),
              city:yup.string().required('please enter your email'),
             
          })

   let Formk=useFormik({
        initialValues:{
            details:'',
            phone:'',
            city:'',
            
  
        },validationSchema:validationSchema
        ,onSubmit:Cash
    })
   useEffect(()=>{
      getAddress()

    },[])


  return<>
  
  <form onSubmit={Formk.handleSubmit} className="max-w-md mx-auto py-40 p-8 rounded-2xl shadow-lg">
  <h2 className="text-2xl font-bold text-gray-800 mb-6">
    Shipping Address
  </h2>

<div className="mb-5">
  <label className="block mb-2 text-sm font-medium text-gray-700">
    Select saved address
  </label>

  <select
    className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
    onChange={(e) => {
      let address = data.find(
        (item) => item._id === e.target.value
      );

      if (address) {
        Formk.setValues({
          details: address.details,
          phone: address.phone,
          city: address.city,
        });
      }
    }}
  >
    <option value="">
      Choose an address
    </option>

    {data?.map((item) => (
      <option key={item._id} value={item._id}>
        {item.city} - {item.phone} 
      </option>
    ))}

  </select>
</div>

  <button
    type="submit"
    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-300"
  >
    Continue
  </button>
</form>
  
  
  </>
}
