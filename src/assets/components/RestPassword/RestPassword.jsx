import { Formik, useFormik } from 'formik'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as yup from 'yup'
import axios from 'axios';
export default function RestPassword() {



    const [iserror, setisError] = useState(false)
  async  function log(values){

    console.log(values);
    


    try{
        let res=await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,values)
        console.log(res);
        setisError(false)
        localStorage.setItem('email',values.email)
        R('/verifycode')

    }catch(err){
        console.log(err);
        if(err.status =="404"){
        console.log('this email doesnt have an account');
        setisError(true)
        }
        
        

    }

    }

  let R=useNavigate()

  let validationSchema = yup.object().shape({
          email:yup.string().email('email is invalild').required('please enter your email'),         
      })
  
    let Formk= useFormik({
        initialValues:{
            email:''
        },validationSchema:validationSchema,
         onSubmit:log
        
    })

    useEffect(() => {
  if (iserror) {
    setisError(false);
  }
}, [Formk.values.email]);


  return <>
<div className="min-h-screen flex justify-center items-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
    <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
      Forget Password
    </h2>

    <form onSubmit={Formk.handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={Formk.values.email}
          onBlur={Formk.handleBlur}
          onChange={Formk.handleChange}
          className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 transition duration-200 ${
            Formk.errors.email && Formk.touched.email
              ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
          }`}
        />
        
        {Formk.errors.email && Formk.touched.email && (
          <div className="mt-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
            <span>{Formk.errors.email}</span>
          </div>
        )}
      </div>

      {iserror && (
        <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
          This email doesn't have an account OR is invalid
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
      >
        Login
      </button>
    </form>
  </div>
</div>
  </>
}
