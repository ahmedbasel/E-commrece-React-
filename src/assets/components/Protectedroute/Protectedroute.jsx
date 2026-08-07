import React from 'react'
import { Navigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
export default function Protectedroute({children}) {


    if(localStorage.getItem('token')){
        return children
    }else{
      
       
     return <Navigate to={'/MessageERR'}></Navigate>
       
    }

    
    
  return <>
  
 
  
  </>
}
