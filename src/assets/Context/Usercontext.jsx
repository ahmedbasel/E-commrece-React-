import axios from "axios";
import { createContext, useEffect, useState } from "react";
import React from 'react' 
import { Navigate } from "react-router-dom";

export let usercontext=createContext();


export default function UsercontextProvider({children}) {
   const [islogin, setisLogin] = useState(null)
   const [userName, setUserName] = useState(
  localStorage.getItem("username")
);

function updateUserName(name){
  localStorage.setItem("username", name);
  setUserName(name);
}
 
let headers={
        token:localStorage.getItem('token')
    }

 

     const [userData, setUserData] = useState(null)
    
   useEffect(() => {
  async function checkToken() {
    const token = localStorage.getItem("token");

    if (!token) {
      setisLogin(false);
      setUserData(null);
      
      return;
    }

    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyToken",
        {
          headers: {
            token,
          },
        }
      );

      console.log(data);
      setUserData(token);
      setisLogin(true);
    } catch (error) {
      console.log(error);
      localStorage.removeItem("token");
      setUserData(null);
      setisLogin(false);
      
    }
  }

  checkToken();
}, []);

    

  return <usercontext.Provider value={{userData,setUserData,setisLogin,islogin,setUserName,userName,updateUserName}}>
    {children}
  </usercontext.Provider>
}
