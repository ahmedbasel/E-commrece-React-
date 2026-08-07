import axios from 'axios';
import { useFormik } from 'formik'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup'
export default function Changepassword() {

    let R=useNavigate()
    
     const [isLoading, setisLoading] = useState(false)
    

    async function Confrim(values) {
        console.log(values);
        setisLoading(true)
        
        try{

            let res=await axios.put(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`,values)
            console.log(res);
            setisLoading(false)
            R('/')

        }catch(err){
            setisLoading(false)
            console.log(err);
            
        }
    }

   let validationSchema = yup.object().shape({
          newPassword:yup.string().matches(/^[A-Z].*$/,'password must start with a Cap letter ').required('password is required '),
         
      })

    let Formk=useFormik({
        initialValues:{
            email:localStorage.getItem("email") || "",
            newPassword:''
        },validationSchema,
        onSubmit:Confrim
    })

  return <>
 <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
    
    
    <div>
      <h2 className="text-3xl font-extrabold text-center text-green-600">
        Create New Password
      </h2>
      <p className="mt-2 text-center text-sm text-gray-500">
        Please enter your new password to secure your account
      </p>
    </div>

    
    

    <form onSubmit={Formk.handleSubmit} className="space-y-5">

      
      <div>
        <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
          New Password
        </label>
        <div className="mt-1">
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            placeholder="••••••••"
            value={Formk.values.newPassword}
            onBlur={Formk.handleBlur}
            onChange={Formk.handleChange}
            className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.newPassword && Formk.touched.newPassword
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.newPassword && Formk.touched.newPassword && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
            <i className="fa-solid fa-circle-exclamation text-xs"></i>
            {Formk.errors.newPassword}
          </p>
        )}
      </div>

      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <i className="fa-solid fa-spinner fa-spin mr-2"></i>
            Resetting Password...
          </>
        ) : (
          "Confirm Password"
        )}
      </button>

    </form>
  </div>
</div>
  </>
}
