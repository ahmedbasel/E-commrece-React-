import React, { useContext, useEffect } from 'react'
import { Outlet, ScrollRestoration, useNavigate } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import { usercontext } from '../../Context/Usercontext'
import Footer from '../Footer/Footer'

export default function Layout() {
 

  let {setUserData} = useContext(usercontext)
  let R=useNavigate()

  return <>

   <Navbar></Navbar>


     <div className="max-w-screen-xl mx-auto py-36">
      <Outlet></Outlet>  
     </div>

 

  <Footer></Footer>
   <ScrollRestoration />
  </>
}
