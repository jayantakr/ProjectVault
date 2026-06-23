import { useEffect, useState } from "react"
import axios from "axios"
import Sidebar from "../components/Sidebar"
import { toast } from "react-toastify"

function Documents(){

const [documents,setDocuments] = useState([])
const [keyword,setKeyword] = useState("")
const [editId,setEditId] = useState(null)
const [editTitle,setEditTitle] = useState("")
const [editDescription,setEditDescription] = useState("")

useEffect(()=>{

fetchDocuments()

},[])

const fetchDocuments = async()=>{

try{

const token = localStorage.getItem("token")

const response = await axios.get(

"http://localhost:5000/api/document/all",

{
headers:{
Authorization:token
}
}

)

setDocuments(response.data)

}

catch(error){

console.log(error)

}

}

const searchDoc = async()=>{

try{

const token = localStorage.getItem("token")

const response = await axios.get(

`http://localhost:5000/api/document/search?keyword=${keyword}`,

{
headers:{
Authorization:token
}
}

)

setDocuments(response.data)

}
catch(error){

console.log(error)

}

}

const deleteDoc = async(id)=>{

const confirmDelete =
window.confirm(
"Are you sure you want to delete this document?"
)

if(!confirmDelete){

return

}

try{

const token = localStorage.getItem("token")

await axios.delete(

`http://localhost:5000/api/document/delete/${id}`,

{
headers:{
Authorization:token
}
}

)
toast.success("Document Deleted Successfully")

fetchDocuments()

}
catch(error){

console.log(error)

}

}

const updateDoc = async()=>{

try{

const token = localStorage.getItem("token")

await axios.put(

`http://localhost:5000/api/document/update/${editId}`,

{
title:editTitle,
description:editDescription
},

{
headers:{
Authorization:token
}
}

)

toast.success("Document Updated Successfully")

setEditId(null)

fetchDocuments()

}
catch(error){

console.log(error)

}

}

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 bg-slate-950 min-h-screen p-10">

<h1 className="text-white text-4xl font-bold mb-8">

All Documents

</h1>

<div className="flex gap-4 mb-8 items-center">

<input
type="text"
placeholder="Search Documents..."
value={keyword}
onChange={(e)=>setKeyword(e.target.value)}
className="
bg-slate-800
border
border-slate-600
text-white
placeholder-gray-400
p-3
rounded-lg
w-[350px]
focus:outline-none
focus:border-blue-500
"
/>

<button
onClick={searchDoc}
className="
bg-blue-600
hover:bg-blue-700
text-white
font-semibold
px-6
py-3
rounded-lg
transition
"
>
Search
</button>

</div>

<div className="space-y-5">

{

documents.map((doc)=>(

<div
key={doc._id}
className="bg-slate-800 p-6 rounded-xl"
>

<h2 className="text-white text-2xl">

📄 {doc.title}

</h2>

<p className="text-gray-400 mt-2 mb-5">

{doc.description}

</p>

{

editId===doc._id && (

<div className="mb-5">

<input
type="text"
value={editTitle}
onChange={(e)=>setEditTitle(e.target.value)}
className="p-3 rounded bg-white text-black w-full mb-3"
/>

<textarea
value={editDescription}
onChange={(e)=>
setEditDescription(e.target.value)
}
className="p-3 rounded bg-white text-black w-full"
></textarea>

<button
onClick={updateDoc}
className="bg-lime-400 text-black font-bold px-5 py-2 rounded mt-4"
>

Save Update

</button>

</div>

)

}

<div className="flex gap-4">

<a
href={`http://localhost:5000/uploads/${doc.file}`}
target="_blank"
rel="noreferrer"
className="bg-green-600 text-white px-4 py-2 rounded"
>

View Document

</a>

<a
href={`http://localhost:5000/uploads/${doc.file}`}
download
className="bg-blue-600 text-white px-5 py-2 rounded"
>

Download

</a>

<button
onClick={()=>{

setEditId(doc._id)
setEditTitle(doc.title)
setEditDescription(doc.description)

}}
className="bg-white text-black font-bold px-5 py-2 rounded"
>

Edit

</button>

<button
onClick={()=>deleteDoc(doc._id)}
className="bg-red-600 text-white px-5 py-2 rounded"
>

Delete

</button>

</div>

</div>

))

}

</div>

</div>

</div>

)

}

export default Documents