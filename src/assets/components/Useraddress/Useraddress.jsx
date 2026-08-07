import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { cartcontext } from '../../Context/Cartcontext'

export default function Useraddress() {


 let{getaddress}= useContext(cartcontext)
 
  const [data, setData] = useState(null)


  async function removeaddress(ID) {
    let res=await axios.delete(`https://ecommerce.routemisr.com/api/v1/addresses/${ID}`,{
        headers:{
            token:localStorage.getItem('token')
        }
    })
    console.log(res);
    getAddress()
    
    
  }

    async function getAddress() {

        let res=await getaddress()

        console.log(res);

        setData(res.data?.data)
        
        
    }


    useEffect(()=>{
        getAddress()
    },[])

  return <>
<div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
  <div className="max-w-5xl mx-auto space-y-8">
    
    
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-5">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Saved Addresses</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your shipping addresses and contact details
        </p>
      </div>
   
      {data?.length > 0 && (
        <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <i className="fa-solid fa-location-dot"></i>
          {data.length} {data.length === 1 ? 'Address' : 'Addresses'}
        </span>
      )}
    </div>

  
    {data?.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.map((item, index) => (
          <div 
            key={item._id || index}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col justify-between"
          >
            <div>
             
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
                <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2.5 py-1 rounded-md">
                  Address #{index + 1}
                </span>
                <span className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                  <i className="fa-solid fa-user text-gray-400 text-xs"></i>
                  {item.name}
                </span>
              </div>

              
              <div className="space-y-3 my-4 text-sm">
                
               
                <div className="flex items-start gap-3 text-gray-700">
                  <i className="fa-solid fa-house text-green-600 mt-1 w-4 text-center"></i>
                  <div className="flex-1">
                    <span className="block text-xs font-medium text-gray-400">Details</span>
                    <p className="font-medium text-gray-900 break-words">{item.details}</p>
                  </div>
                </div>

                
                <div className="flex items-center gap-3 text-gray-700">
                  <i className="fa-solid fa-city text-green-600 w-4 text-center"></i>
                  <div>
                    <span className="block text-xs font-medium text-gray-400">City</span>
                    <p className="font-semibold text-gray-900">{item.city}</p>
                  </div>
                </div>

                
                <div className="flex items-center gap-3 text-gray-700">
                  <i className="fa-solid fa-phone text-green-600 w-4 text-center"></i>
                  <div>
                    <span className="block text-xs font-medium text-gray-400">Phone Number</span>
                    <p className="font-medium text-gray-900">{item.phone}</p>
                  </div>
                </div>

              </div>
            </div>

            
            <div className="pt-4 mt-2 border-t border-gray-100">
              <button
                onClick={() => removeaddress(item._id)}
                className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white py-2.5 rounded-lg font-medium text-sm transition-all duration-200 border border-red-100"
              >
                <i className="fa-regular fa-trash-can"></i>
                Delete Address
              </button>
            </div>

          </div>
        ))}
      </div>
    ) : (
      
      <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center max-w-md mx-auto my-12 shadow-sm">
        <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
          <i className="fa-solid fa-map-location-dot"></i>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">No Addresses Found</h3>
        <p className="text-gray-500 text-sm mb-6">
          You haven't added any contact or shipping addresses yet.
        </p>
      </div>
    )}

  </div>
</div>


  
  </>
}
