import { useFormik } from 'formik';
import React, { useState } from 'react'
import * as yup from 'yup'
import axios from 'axios'

export default function Address() {


  const [errorMessage, setErrorMessage] = useState(false)

 const [isLoading, setisLoading] = useState(false)
 const [issuccess , setisSuccess ] = useState(false)
    async function confrim(values) {
      setisLoading(true)
     console.log(values);
        let res=await axios.post(`https://ecommerce.routemisr.com/api/v1/addresses/`,values,{
            headers:{
                token:localStorage.getItem('token')
            }
        })
    
        setisLoading(false)
        setisSuccess(true)
        console.log(res);
       
          
        
    }


    let validationSchema = yup.object().shape({
        name:yup.string().min(3,'min length is 3 ').max(15, 'max length is 15').required('name is required ') ,
        phone:yup.string().matches(/^(01)[0-2,5]{1}[0-9]{8}$/,'Phone must be a Egyption number').required('phone number is required ')
    })
 
 let Formk=  useFormik( {
    initialValues:{
        name:'',
        details:'',
        phone:'',
        city:''
    },validationSchema:validationSchema,
    onSubmit:confrim
 } )











  return<>
 <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
    
    
    <div>
      <h2 className="text-3xl font-extrabold text-center text-green-600">
        Add address
      </h2>
    
    </div>

   


    <form onSubmit={Formk.handleSubmit} className="space-y-4">

      
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Full Name
        </label>
        <div className="mt-1">
          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={Formk.values.name}
            onBlur={Formk.handleBlur}
            onChange={Formk.handleChange}
            className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.name && Formk.touched.name
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.name && Formk.touched.name && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <i className="fa-solid fa-circle-exclamation"></i>
            {Formk.errors.name}
          </p>
        )}
      </div>

    
      <div>
        <label htmlFor="details" className="block text-sm font-medium text-gray-700">
          Details / Address
        </label>
        <div className="mt-1">
          <input
            id="details"
            name="details"
            type="text"
            placeholder="Street address, apartment..."
            value={Formk.values.details}
            onBlur={Formk.handleBlur}
            onChange={Formk.handleChange}
            className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.details && Formk.touched.details
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.details && Formk.touched.details && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <i className="fa-solid fa-circle-exclamation"></i>
            {Formk.errors.details}
          </p>
        )}
      </div>

      
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
          Phone Number
        </label>
        <div className="mt-1">
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="01012345678"
            value={Formk.values.phone}
            onBlur={Formk.handleBlur}
            onChange={Formk.handleChange}
            className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.phone && Formk.touched.phone
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.phone && Formk.touched.phone && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <i className="fa-solid fa-circle-exclamation"></i>
            {Formk.errors.phone}
          </p>
        )}
      </div>

      
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700">
          City
        </label>
        <div className="mt-1">
          <input
            id="city"
            name="city"
            type="text"
            placeholder="Cairo"
            value={Formk.values.city}
            onBlur={Formk.handleBlur}
            onChange={Formk.handleChange}
            className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.city && Formk.touched.city
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.city && Formk.touched.city && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <i className="fa-solid fa-circle-exclamation"></i>
            {Formk.errors.city}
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
            Updating...
          </>
        ) : (
          "Save Changes"
        )}
      </button>


      {issuccess &&(
    
  <div className="p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-50" role="alert">
  <span className="font-medium"></span> Address added successfully
</div>


      )}

    </form>
  </div>
</div>
  
  </>
}
