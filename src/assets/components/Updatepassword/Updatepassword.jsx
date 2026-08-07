import axios from 'axios'
import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as yup from 'yup'
export default function Updatepassword() {


  const [iserror, setisError] = useState(false)
const [issuccess, setisSuccess ] = useState(false)
 const [isLoading, setisLoading] = useState(false)

    async function confrim(values) {
      setisLoading(true)

      try{
    let res=await axios.put(`https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`,values,{
            headers:{
                token:localStorage.getItem('token')
            }
        })

        setisError(false)
        setisLoading(false)
        setisSuccess(true)
        console.log(res);
      }catch(err){
        console.log(err);
        setisLoading(false)
        setisSuccess(false)
        if(err.status==400){
          setisError(true)
        }
        
      }
        
        
    }

     let validationSchema = yup.object().shape({
            password:yup.string().matches(/^[A-Z].*$/,'password must start with a Cap letter ').required('password is required '),
            rePassword:yup.string().oneOf([yup.ref('password')],'Repassword dont match the password').required('rePassword is required '),
        })
     
     let Formk=  useFormik( {
        initialValues:{
            currentPassword:'',
            password:'',
            rePassword:'',
           
        },validationSchema:validationSchema,
        onSubmit:confrim
     } )
         












  return<>
<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
        
        
        <div>
          <h2 className="text-3xl font-extrabold text-center text-green-600">
            Change Password
          </h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            Choose a strong password to protect your account
          </p>
        </div>

        
        {iserror && (
          <div className="p-4 rounded-lg bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation"></i>
            <p>Current Password incorrect</p>
          </div>
        )}


        {issuccess &&(
  <div className="p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-50" role="alert">
  <span className="font-medium"></span> success
</div>

        )}




        <form onSubmit={Formk.handleSubmit} className="space-y-4">
          
          
          <div>
            <label
              htmlFor="currentPassword"
              className="block text-sm font-medium text-gray-700"
            >
              Current Password
            </label>
            <div className="mt-1">
              <input
                id="currentPassword"
                name="currentPassword"
                type="password"
                placeholder="••••••••"
                value={Formk.values.currentPassword}
                onBlur={Formk.handleBlur}
                onChange={Formk.handleChange}
                className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
                  Formk.errors.currentPassword && Formk.touched.currentPassword
                    ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                }`}
              />
            </div>
            {Formk.errors.currentPassword && Formk.touched.currentPassword && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation"></i>
                {Formk.errors.currentPassword}
              </p>
            )}
          </div>

          
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              New Password
            </label>
            <div className="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={Formk.values.password}
                onBlur={Formk.handleBlur}
                onChange={Formk.handleChange}
                className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
                  Formk.errors.password && Formk.touched.password
                    ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                }`}
              />
            </div>
            {Formk.errors.password && Formk.touched.password && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation"></i>
                {Formk.errors.password}
              </p>
            )}
          </div>

          
          <div>
            <label
              htmlFor="rePassword"
              className="block text-sm font-medium text-gray-700"
            >
              Confirm New Password
            </label>
            <div className="mt-1">
              <input
                id="rePassword"
                name="rePassword"
                type="password"
                placeholder="••••••••"
                value={Formk.values.rePassword}
                onBlur={Formk.handleBlur}
                onChange={Formk.handleChange}
                className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
                  Formk.errors.rePassword && Formk.touched.rePassword
                    ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
                }`}
              />
            </div>
            {Formk.errors.rePassword && Formk.touched.rePassword && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation"></i>
                {Formk.errors.rePassword}
              </p>
            )}
          </div>

          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
          >
            {isLoading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                Updating Password...
              </>
            ) : (
              'Update Password'
            )}
          </button>
        </form>
      </div>
    </div>
  
  </>
}
