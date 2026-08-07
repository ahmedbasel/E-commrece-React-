import axios from 'axios';
import { Formik, useFormik } from 'formik'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import * as yup from 'yup'
import { usercontext } from '../../../Context/Usercontext';
export default function Signup() {

     let {setUserData,setisLogin}=  useContext(usercontext)
   let R= useNavigate()

   const [iserror, setisError] = useState(false)

    const [isLoading, setisLoading] = useState(false)

    async function handelREG(values){

      setisLoading(true)
       


        try{
              let {data}=await  axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,values )
            console.log(data);
            localStorage.setItem('token',data.token)
            localStorage.setItem('username',data.user.name)
            localStorage.setItem('email',data.user.email)
            setisError(false)
            setisLogin(true)
            setisLoading(false)
            R('/')
            
            setUserData(data.token)

        }catch(err){
         setisLogin(false)
         setisLoading(false)
            console.log(err);
            if(err.status=409){

              setisError(true)

            }

            setTimeout(()=>{
              setisError(false)
            },3000)
            
        }
         
       
    }

    let validationSchema = yup.object().shape({
        name:yup.string().min(3,'min length is 3 ').max(15, 'max length is 15').required('name is required ') ,
        email:yup.string().email('email is invalild').required('please enter your email'),
        password:yup.string().matches(/^[A-Z].*$/,'password must start with a Cap letter ').required('password is required '),
        rePassword:yup.string().oneOf([yup.ref('password')],'Repassword dont match the password').required('rePassword is required '),
        phone:yup.string().matches(/^(01)[0-2,5]{1}[0-9]{8}$/,'Phone must be a Egyption number').required('phone number is required ')
    })
 
 let Formk=  useFormik( {
    initialValues:{
        name:'',
        email:'',
        password:'',
        rePassword:'',
        phone:''
    },validationSchema:validationSchema,
    onSubmit:handelREG
 } )
     

  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
    
   
    <div>
      <h2 className="text-3xl font-extrabold text-center text-green-600">
        Create Account
      </h2>
      <p className="mt-2 text-center text-sm text-gray-500">
        Sign up today to get started
      </p>
    </div>

    
    {iserror && (
      <div className="p-4 rounded-lg bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-2">
        <i className="fa-solid fa-circle-exclamation"></i>
        <p>Account already exists</p>
      </div>
    )}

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
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email Address
        </label>
        <div className="mt-1">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={Formk.values.email}
            onBlur={Formk.handleBlur}
            onChange={Formk.handleChange}
            className={`w-full rounded-lg border px-4 py-2.5 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.email && Formk.touched.email
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.email && Formk.touched.email && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <i className="fa-solid fa-circle-exclamation"></i>
            {Formk.errors.email}
          </p>
        )}
      </div>

      
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
          Password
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
        <label htmlFor="rePassword" className="block text-sm font-medium text-gray-700">
          Confirm Password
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

      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
      >
        {isLoading ? (
          <>
            <i className="fa-solid fa-spinner fa-spin mr-2"></i>
            Creating account...
          </>
        ) : (
          "Register"
        )}
      </button>

      
      <p className="text-center text-sm text-gray-600 pt-2">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-green-600 hover:text-green-700 transition-colors">
          Log in
        </Link>
      </p>

    </form>
  </div>
</div>
  )
}
