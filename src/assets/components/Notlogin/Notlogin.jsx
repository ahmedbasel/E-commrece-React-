import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { usercontext } from '../../Context/Usercontext'
export default function Notlogin({children}) {

 

    let {islogin}=useContext(usercontext)

    if(!islogin){
        return children
    }else{
        return <Navigate to={'/'}></Navigate>
    }

    
  return<>
  
  </>
}
