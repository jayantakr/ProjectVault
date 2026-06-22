import { useState } from "react"
import axios from "axios"

import Sidebar from "../components/Sidebar"
import { toast } from "react-toastify"

function Upload(){

const [title,setTitle] = useState("")
const [description,setDescription] = useState("")
const [file,setFile] = useState(null)
const [uploadProgress,setUploadProgress] = useState(0)

const handleUpload = async()=>{

if(!title){

toast.error("Please Enter Document Title")

return

}

if(!description){

toast.error("Please Enter Description")

return

}

if(!file){

toast.error("Please Select A File")

return

}

try{

const formData = new FormData()

formData.append("title",title)
formData.append("description",description)
formData.append("file",file)

const response = await axios.post(

"http://localhost:5000/api/document/upload",

formData,

{

onUploadProgress:(progressEvent)=>{

const percentCompleted = Math.round(

(progressEvent.loaded * 100) /

progressEvent.total

)

setUploadProgress(percentCompleted)

}

}

)

toast.success("Document Uploaded Successfully")
setTitle("")
setDescription("")
setFile(null)
setUploadProgress(0)

}

catch(error){

toast.error(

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

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 shadow-2xl p-8 rounded-xl mt-10 max-w-[700px]">

<input
type="text"
placeholder="Document Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
className="w-full p-4 rounded-lg mb-5 bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>

<textarea
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
className="w-full p-4 rounded-lg mb-5 h-[120px] bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>

<input
type="file"
onChange={(e)=>setFile(e.target.files[0])}
className="w-full bg-white text-black p-3 rounded-lg border border-gray-300 mb-6"
/>
{file && (

<p className="text-green-400 mt-2">

Selected File: {file.name}

</p>

)}
{uploadProgress > 0 && (

<div className="mb-5">

<p className="text-green-400 font-semibold mb-2">
Uploading... {uploadProgress}%
</p>

<div className="w-full bg-gray-700 rounded-full h-4">

<div

className="bg-green-500 h-4 rounded-full transition-all duration-300"

style={{ width: `${uploadProgress}%` }}

></div>

</div>

</div>

)}
<button
onClick={handleUpload}
className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition"
>

Upload Document

</button>

</div>

</div>

</div>

)

}

export default Upload