import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"

export default async function ProductsPage({searchParams}:any){

 const category = searchParams.cat

 const products = await prisma.product.findMany({
  where: category ? {category:category} : {}
 })

 return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Products
</h1>

<div className="grid grid-cols-4 gap-6">

{products.map((p)=>(
<ProductCard key={p.id} product={p}/>
))}

</div>

</div>

 )

}