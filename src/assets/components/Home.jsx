import { useState } from "react"

 
 export function Home(){

    const [count, setcount] = useState(0)
    const [username, setusername] = useState("ahmedbasel")

    function changecount(){

        setcount(Math.round(Math.random()*100))
    }
    return <>

  
  <div className="">
      <h1 className="">helllo baby</h1>

      <h1 className={count > 30 ? 'bg-green-400': 'bg-red-500' }>{count}</h1>
      <button onClick={()=>{changecount()}} className="bg-sky-300 rounded p-2">change</button>
      <p>{username}</p>
  </div>

    </>
}