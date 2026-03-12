"use client"

import { useState } from "react"

export default function CartPage(){

 const [cart,setCart] = useState<any[]>([])

 return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Cart
</h1>

{cart.length === 0 ? (

<p>Your cart is empty</p>

) : (

<div>

{cart.map((item)=>(
<div key={item.id}>
{item.name}
</div>
))}

</div>

)}

</div>

 )

}