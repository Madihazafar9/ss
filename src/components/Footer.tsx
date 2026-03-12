import { Facebook,Instagram,Twitter } from "lucide-react"

export default function Footer(){

return(

<footer className="bg-black text-white p-10 text-center">

<div className="flex justify-center gap-6">

<Instagram/>
<Facebook/>
<Twitter/>

</div>

<p className="mt-4">
© WebStore 2026
</p>

</footer>

)

}