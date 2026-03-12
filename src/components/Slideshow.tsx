"use client"

import { useEffect, useState } from "react"

const images = [
 "/slider/1.jpg",
 "/slider/2.jpg",
 "/slider/3.jpg",
 "/slider/4.jpg",
 "/slider/5.jpg",
 "/slider/6.jpg",
 "/slider/7.jpg"
]

export default function Slideshow(){

 const [index,setIndex] = useState(0)

 useEffect(()=>{

  const interval = setInterval(()=>{

   setIndex((prev)=>(prev+1)%images.length)

  },4000)

  return ()=>clearInterval(interval)

 },[])

 return(

<div className="w-full h-130 overflow-hidden">

<img
src={images[index]}
className="w-full h-full object-cover transition-all duration-700"
/>

</div>

 )

}