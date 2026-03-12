"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin(){

 const router = useRouter()

 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")

 const login = async()=>{

  if(email==="admin@gmail.com" && password==="123456"){

   router.push("/admin/dashboard")

  }else{

   alert("Wrong credentials")

  }

 }

 return(

<div className="flex justify-center items-center h-screen">

<div className="border p-8 w-80">

<h2 className="text-xl font-bold mb-4">
Admin Login
</h2>

<input
type="email"
placeholder="Email"
className="border p-2 w-full mb-3"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="border p-2 w-full mb-3"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={login}
className="bg-black text-white w-full p-2"
>

Login

</button>

</div>

</div>

 )

}
