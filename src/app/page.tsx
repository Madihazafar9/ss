import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"
import Slideshow from "@/components/Slideshow"

export default async function HomePage(){

 const products = await prisma.product.findMany()

 return(

<div>

<Slideshow/>

<div className="grid grid-cols-4 gap-6 p-10">

{products.map((p)=>(
<ProductCard key={p.id} product={p}/>
))}

</div>

</div>

 )

}