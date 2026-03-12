export default function ContactPage(){

return(

<div className="p-10 max-w-xl mx-auto">

<h1 className="text-3xl font-bold mb-6">
Contact Us
</h1>

<form className="flex flex-col gap-4">

<input
type="text"
placeholder="Your Name"
className="border p-3 rounded"
/>

<input
type="email"
placeholder="Email"
className="border p-3 rounded"
/>

<textarea
placeholder="Message"
className="border p-3 rounded"
/>

<button
className="bg-black text-white p-3 rounded hover:bg-gray-800"
>

Send Message

</button>

</form>

</div>

)

}