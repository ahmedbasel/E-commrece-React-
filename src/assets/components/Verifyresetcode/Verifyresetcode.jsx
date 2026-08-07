import axios from 'axios';
import { useFormik } from 'formik'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup'

export default function Verifyresetcode() {


    let R=useNavigate()

    const [iserror, setisError] = useState(false)

   async function confrim(values){
    console.log(values);

    try{

        let res=await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`,values)
        console.log(res);
         setisError(false)
        R('/changepassword')


        

    }catch(err){
      setisError(true)
        console.log(err);
        
    }

    

    } 

 let validationSchema = yup.object().shape({
  resetCode: yup
    .string()
    .length(6, "Reset code must be 6 digits")
    .matches(/^\d+$/, "Reset code must contain only numbers")
    .required("Please enter your reset code"),
});

    let Formk=useFormik({
        initialValues:{
            resetCode:''
        },validationSchema:validationSchema,
        onSubmit:confrim
    })

  return <>
 
<div className="min-h-screen flex justify-center items-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
    <h2 className="text-3xl font-bold text-center text-green-600 mb-2">
      Verify Reset Code
    </h2>
    <p className="text-center text-sm text-gray-500 mb-6">
      Please enter the verification code sent to your email
    </p>

    <form onSubmit={Formk.handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="resetCode" className="block mb-2 text-sm font-medium text-gray-700">
          Reset Code
        </label>
        
        {/* حاوية المدخل مع أيقونة وتنسيق مخصص للكود */}
        <div className="relative">
          <input
            id="resetCode"
            name="resetCode"
            type="text"
            maxLength={6}
            placeholder="• • • • • •"
            value={Formk.values.resetCode}
            onBlur={Formk.handleBlur}
            onChange={Formk.handleChange}
            className={`w-full rounded-xl border px-4 py-3.5 text-center text-2xl font-mono tracking-[0.5em] font-semibold transition duration-200 focus:outline-none focus:ring-2 ${
              Formk.errors.resetCode && Formk.touched.resetCode
                ? 'border-red-300 bg-red-50/30 text-red-900 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 bg-gray-50/50 text-gray-800 focus:bg-white focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>

        {Formk.errors.resetCode && Formk.touched.resetCode && (
          <div className="mt-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation text-xs"></i>
            <span>{Formk.errors.resetCode}</span>
          </div>
        )}
      </div>

      {iserror && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg text-center" role="alert">
          The verification code is incorrect or invalid.
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-3.5 rounded-xl font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-300 shadow-md hover:shadow-lg"
      >
        Verify
      </button>
    </form>
  </div>
</div>
  </>

}
