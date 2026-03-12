"use client"

import { useState } from "react"

export default function Dashboard(){

 const [name,setName] = useState("")
 const [price,setPrice] = useState("")
 const [category,setCategory] = useState("")
 const [image,setImage] = useState<any>(null)

 const addProduct = async()=>{

  const formData = new FormData()

  formData.append("name",name)
  formData.append("price",price)
  formData.append("category",category)
  formData.append("image",image)

  await fetch("/api/upload",{
   method:"POST",
   body:formData
  })

  alert("Product Added")

 }

 return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Admin Dashboard
</h1>

<div className="flex flex-col gap-4 max-w-md">

<input
placeholder="Product Name"
className="border p-2"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Price"
className="border p-2"
onChange={(e)=>setPrice(e.target.value)}
/>

<input
placeholder="Category"
className="border p-2"
onChange={(e)=>setCategory(e.target.value)}
/>

<input
type="file"
onChange={(e)=>setImage(e.target.files?.[0])}
/>

<button
onClick={addProduct}
className="bg-black text-white p-2"
>

Add Product

</button>

</div>

</div>

 )

}