import React from 'react'
import { useState } from 'react'
import Chlid from '../Child/Chlid'

export default function Ahmed() {

    const [count, setcount] = useState(20)
    const [username, setusername] = useState("AHMEDbasel")


    const [products, setproducts] = useState([
{
    id: 1,
    code: "PRD001",
    category: "Electronics",
    count: 10,
    onSale: true,
    price: 15000,
  },
  {
    id: 2,
    code: "PRD002",
    category: "Mobiles",
    count: 15,
    onSale: false,
    price: 12000,
  },
  {
    id: 3,
    code: "PRD003",
    category: "Laptops",
    count: 8,
    onSale: true,
    price: 25000,
  },
  {
    id: 4,
    code: "PRD004",
    category: "Accessories",
    count: 20,
    onSale: false,
    price: 500,
  },
  {
    id: 5,
    code: "PRD005",
    category: "Gaming",
    count: 5,
    onSale: true,
    price: 30000,
  },
  {
    id: 6,
    code: "PRD006",
    category: "Tablets",
    count: 12,
    onSale: false,
    price: 9000,
  },    
    ]);


    function deleteproduct(PID){
        //deep copy 

        let newproducts=structuredClone(products)

        //update

        newproducts=newproducts.filter((product)=>PID!=product.id)

        //set state

        setproducts(newproducts)
    }

  function  updateprodut(productindex){
         //deep copy 

        let newproducts=structuredClone(products)

        //update

         newproducts[productindex].count++

        //set state

        setproducts(newproducts)
    }
  return <>
  
  

  <div className="max-w-7xl mx-auto ">

<div className="flex flex-wrap">
        {products.map((product,index)=>  <Chlid updateprodut={updateprodut} index={index} deleteproduct={deleteproduct} deatils={product}></Chlid>)}

</div>


   
</div>

  



  </>
    



       
      

       
      
    
  
}
