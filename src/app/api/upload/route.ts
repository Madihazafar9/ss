import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function POST(req:Request){

 const data = await req.formData()

 const name = data.get("name") as string
 const price = Number(data.get("price"))
 const category = data.get("category") as string
 const file = data.get("image") as File

 const bytes = await file.arrayBuffer()

 const buffer = Buffer.from(bytes)

 const filePath = path.join(process.cwd(),"public/uploads",file.name)

 fs.writeFileSync(filePath,buffer)

 const product = await prisma.product.create({

  data:{
   name,
   price,
   category,
   image:`/uploads/${file.name}`
  }

 })

 return NextResponse.json(product)

}