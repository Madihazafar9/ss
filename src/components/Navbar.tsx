"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {

 const [open,setOpen] = useState(false)

 return (

<nav className="bg-black text-white px-10 py-4 flex justify-between items-center">

{/* Logo */}

<Link href="/" className="flex items-center gap-2 group">

<img src="/logo.png" className="w-10 h-10"/>

<span className="text-xl font-bold group-hover:text-yellow-400 transition">
WebStore
</span>

</Link>

{/* Menu */}

<div className="flex gap-8 items-center">

<Link href="/" className="hover:text-yellow-400 transition">
Home
</Link>

<div
className="relative"
onMouseEnter={()=>setOpen(true)}
onMouseLeave={()=>setOpen(false)}
>

<span className="cursor-pointer hover:text-yellow-400 transition">
Products
</span>

{open && (

<div className="absolute top-6 bg-white text-black p-4 shadow-lg rounded w-40">

<div className="mb-2 font-bold">
Men
</div>

<Link href="/products?cat=men-sandal" className="block hover:text-yellow-500">
Sandal
</Link>

<Link href="/products?cat=men-shoe" className="block hover:text-yellow-500">
Shoe
</Link>

<div className="mt-3 font-bold">
Women
</div>

<Link href="/products?cat=women-flats" className="block hover:text-yellow-500">
Flats
</Link>

<Link href="/products?cat=women-heel" className="block hover:text-yellow-500">
Heel
</Link>

<Link href="/products?cat=women-sneaker" className="block hover:text-yellow-500">
Sneaker
</Link>

</div>

)}

</div>

<Link href="/about" className="hover:text-yellow-400 transition">
About
</Link>

<Link href="/contact" className="hover:text-yellow-400 transition">
Contact
</Link>

<Link href="/cart" className="hover:text-yellow-400 transition">
Cart
</Link>

{/* Login Button */}

<Link
href="/admin/login"
className="bg-yellow-500 text-black px-4 py-2 rounded hover:bg-yellow-400 transition"
>
Login
</Link>

</div>

</nav>

 )
}