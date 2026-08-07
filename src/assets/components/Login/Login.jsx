import axios from 'axios';
import { Formik, useFormik } from 'formik'
import { Link, useNavigate } from 'react-router-dom';
import * as yup from 'yup'
import React, { useContext, useEffect, useState } from 'react'
import { usercontext } from '../../Context/Usercontext';






export default function Login() {



 const [errorMessage, setErrorMessage] = useState("");
  

  const [iserror, setisError] = useState(false)


 let {setUserData,setisLogin}= useContext(usercontext);

 const [isLoading, setisLoading] = useState(false)

  let R=useNavigate()
  async function Log(values){
    console.log(values);

    setisLoading(true)

    try{

      let {data}= await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`,values)
      console.log(data);
      localStorage.setItem('token',data.token)
      localStorage.setItem('username',data.user.name)
      localStorage.setItem('email',data.user.email)
      
      R('/')
      setUserData(data.token)
      setisLogin(true)
      setisLoading(false)
      setisError(false)

      
    }catch(err){
    
      console.log(err.response.data.message);
      setErrorMessage(err.response.data.message);
      setIsError(true);
      setIsLogin(false);
      
    }finally {
    setisLoading(false);
}
    
  }

     let validationSchema = yup.object().shape({
          email:yup.string().email('email is invalild').required('please enter your email'),
          password:yup.string().required('password is required '),
         
      })

let Formk= useFormik({
  initialValues:{
    email:'',
    password:''
  },validationSchema:validationSchema,
  onSubmit:Log
})


useEffect(() => {
  if (errorMessage) {
    const timer = setTimeout(() => {
      setErrorMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }
}, [errorMessage]);

  return <>
  <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-8">
    
    
    <div>
      <h2 className="text-3xl font-extrabold text-center text-green-600">
        Welcome Back
      </h2>
      <p className="mt-2 text-center text-sm text-gray-500">
        Please login to your account
      </p>
    </div>

    
    {errorMessage && (
      <div className="p-4 rounded-lg bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-2">
        <i className="fa-solid fa-circle-exclamation"></i>
        <p>{errorMessage}</p>
      </div>
    )}

    <form onSubmit={Formk.handleSubmit} className="space-y-6">
      
      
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
            className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.email && Formk.touched.email 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.email && Formk.touched.email && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
             <i className="fa-solid fa-circle-exclamation text-xs"></i>
             {Formk.errors.email}
          </p>
        )}
      </div>

     
      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <Link 
            to="/restpassword" 
            className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
          >
            Forgot password?
          </Link>
        </div>
        <div className="mt-1">
          <input 
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={Formk.values.password} 
            onBlur={Formk.handleBlur} 
            onChange={Formk.handleChange}  
            className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 transition duration-200 ${
              Formk.errors.password && Formk.touched.password 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
            }`}
          />
        </div>
        {Formk.errors.password && Formk.touched.password && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
             <i className="fa-solid fa-circle-exclamation text-xs"></i>
             {Formk.errors.password}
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
            Loading...
          </>
        ) : (
          "Login"
        )}
      </button>

    </form>
  </div>
</div>
  
  </>
}
