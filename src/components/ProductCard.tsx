export default function ProductCard({product}:any){

return(

<div className="border rounded-lg p-4 shadow hover:shadow-xl">

<img src={product.image} className="w-full h-52 object-cover"/>

<h2 className="font-bold mt-2">
{product.name}
</h2>

<p className="text-yellow-600">
${product.price}
</p>

</div>

)

}