import React from 'react'

export default function Chlid({ deatils ,deleteproduct,index,updateprodut}) {

  let { id, code, price,category,count ,onSale} = deatils;

  return (
    <>

    <div className="w-1/3 p-4">
    <div className="bg-gray-200 rounded-md p-1 relative">
      <span>{index}</span>
      <p>ID:{id}</p>
      <p>Code:{code}</p>
      <p>category:{category}</p>
      <p>price:{price}EGP</p>
      <p>count:{count}</p>
      {onSale==true ? <div className='sale'>sale</div>:''}
      <button onClick={()=>deleteproduct(id)} className='bg-red-600 text-white hover:border-red-400 mt-2 py-1 w-full rounded'>delete</button>
      <button onClick={()=>updateprodut(index)} className='bg-yellow-600 text-white hover:border-red-400 mt-2 py-1 w-full rounded'>update</button>

    </div>
    </div>
    </>
  );
} 