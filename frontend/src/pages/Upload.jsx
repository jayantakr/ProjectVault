import { useState } from "react"
import axios from "axios"

import Sidebar from "../components/Sidebar"

function Upload(){

const [title,setTitle] = useState("")
const [description,setDescription] = useState("")
const [file,setFile] = useState(null)

const handleUpload = async()=>{

try{

const formData = new FormData()

formData.append("title",title)
formData.append("description",description)
formData.append("file",file)

const response = await axios.post(

"http://localhost:5000/api/document/upload",

formData

)

alert(response.data.message)

}

catch(error){

alert(

error.response?.data?.message ||

"Upload Failed"

)

}

}

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 bg-slate-950 min-h-screen p-10">

<h1 className="text-yellow-300 text-4xl font-bold">

Upload Document

</h1>

<p className="text-gray-400 mt-3">

Upload your POC files here.

</p>

<div className="bg-slate-800 p-8 rounded-xl mt-10 max-w-[700px]">

<input
type="text"
placeholder="Document Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
className="w-full p-4 rounded mb-5"
/>

<textarea
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
className="w-full p-4 rounded mb-5 h-[120px]"
/>

<input
type="file"
onChange={(e)=>setFile(e.target.files[0])}
className="w-full text-white mb-6"
/>

<button
onClick={handleUpload}
className="bg-blue-600 text-white px-8 py-3 rounded-lg"
>

Upload Document

</button>

</div>

</div>

</div>

)

}

export default Upload