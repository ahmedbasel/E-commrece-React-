import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Home } from './assets/components/Home'
import Chlid from './assets/components/Child/Chlid'
import Ahmed from './assets/components/Ahmed/Ahmed'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './assets/components/About/about'
import Parent from './assets/components/parent/parent'
import Layout from './assets/components/Layout/Layout'
import Notfound from './assets/components/Notfound/Notfound'
import Homepage from './assets/components/Homepage/Homepage'
import Cart from './assets/components/Cart/Cart'
import Product from './assets/components/Product/Product'
import Categories from './assets/components/Categories/Categories'
import Login from './assets/components/Login/Login'
import Signup from './assets/components/Login/Signup/Signup'
import UsercontextProvider from './assets/Context/Usercontext'
import Protectedroute from './assets/components/Protectedroute/Protectedroute'
import ProductDeatlis from './assets/components/ProductDeatlis/ProductDeatlis'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Addtocartmessage from './assets/components/Addtocartmessage/Addtocartmessage'
import CartcontextProvider from './assets/Context/Cartcontext'
import toast, { Toaster } from 'react-hot-toast';
import Brands from './assets/components/Brands/Brands'
import Checkout from './assets/components/Checkout/Checkout'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Wishlist from './assets/components/Wishlist/Wishlist'
import RestPassword from './assets/components/RestPassword/RestPassword'
import Verifyresetcode from './assets/components/Verifyresetcode/Verifyresetcode'
import Changepassword from './assets/components/Changepassword/Changepassword'
import Updatepassword from './assets/components/Updatepassword/Updatepassword'
import Updatedata from './assets/components/Updatedata/Updatedata'
import Address from './assets/components/Addaddress/address'
import Useraddress from './assets/components/Useraddress/Useraddress'
import Cashorder from './assets/components/Cashorder/Cashorder'
import Cashdone from './assets/components/Cashdone/Cashdone'
import Notlogin from './assets/components/Notlogin/Notlogin'
import { ScrollRestoration } from "react-router-dom";
let R=createBrowserRouter([
  {path:'', element:<Layout></Layout>,children:[
  {index:true, element:<Homepage></Homepage>},
  {path:'Cart', element:<Protectedroute><Cart></Cart></Protectedroute>},
  {path:'Wishlist', element:<Protectedroute><Wishlist></Wishlist></Protectedroute>},
  {path:'Products', element:<Product></Product> },
  {path:'categories', element:<Categories></Categories>},
  {path:'ProductDeatlis/:id', element:<ProductDeatlis></ProductDeatlis>},
  {path:'MessageERR', element:<Addtocartmessage></Addtocartmessage>},
  {path:'Checkout', element:<Protectedroute><Checkout></Checkout></Protectedroute>},
  {path:'brands', element:<Brands></Brands>},
  {path:'login', element:<Notlogin><Login></Login></Notlogin>},
  {path:'restpassword', element:<Notlogin><RestPassword></RestPassword></Notlogin>},
  {path:'verifycode', element:<Notlogin><Verifyresetcode></Verifyresetcode></Notlogin>},
  {path:'changepassword', element:<Notlogin><Changepassword></Changepassword></Notlogin>},
  {path:'updatepassword', element:<Protectedroute><Updatepassword></Updatepassword></Protectedroute>},
  {path:'updatedata', element:<Protectedroute><Updatedata></Updatedata></Protectedroute>},
  {path:'addaddress', element:<Protectedroute><Address></Address></Protectedroute>},
  {path:'useraddress', element:<Protectedroute><Useraddress></Useraddress></Protectedroute>},
  {path:'cashorder', element:<Protectedroute><Cashorder></Cashorder></Protectedroute>},
  {path:'Cashorderdone', element:<Protectedroute><Cashdone></Cashdone></Protectedroute>},
  {path:'signup', element:<Notlogin><Signup></Signup></Notlogin>},
  {path:'*', element:<Notfound></Notfound>},
  ]},
 

])


let query=new QueryClient()
function App() {
 

  return <QueryClientProvider client={query}>
     <UsercontextProvider>
     <CartcontextProvider>
   
     <RouterProvider router={R} />
     
     <Toaster />
    <ReactQueryDevtools/>
 
  </CartcontextProvider>
  </UsercontextProvider>
  </QueryClientProvider>


 
}

export default App
