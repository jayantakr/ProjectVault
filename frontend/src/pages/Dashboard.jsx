import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

import Sidebar from "../components/Sidebar"

function Dashboard(){

const navigate = useNavigate()

const [stats,setStats] = useState({})

const [documents,setDocuments] = useState([])

useEffect(()=>{

fetchStats()

fetchDocuments()

},[])

const fetchStats = async()=>{

try{

const token = localStorage.getItem("token")

const response = await axios.get(

"http://localhost:5000/api/document/stats",

{
headers:{
Authorization:token
}
}

)

setStats(response.data)

}

catch(error){

console.log(error)

}

}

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

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 bg-slate-950 min-h-screen p-10">

<h1 className="text-white text-4xl font-bold">

Dashboard

</h1>

<p className="text-gray-400 mb-10 mt-2">

Welcome to ProjectVault Dashboard

</p>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

<div

onClick={()=>navigate("/documents")}

className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-8 rounded-xl shadow-2xl cursor-pointer hover:scale-105 transition"

>

<h2 className="text-white text-2xl font-bold mb-4">

📄 Total Documents

</h2>

<p className="text-blue-400 text-5xl">

{stats.totalDocuments || 0}

</p>

</div>

<div

onClick={()=>navigate("/users")}

className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-8 rounded-xl shadow-2xl cursor-pointer hover:scale-105 transition"

>

<h2 className="text-white text-2xl font-bold mb-4">

👤 Total Users

</h2>

<p className="text-green-400 text-5xl">

{stats.totalUsers || 0}

</p>

</div>

<div

onClick={()=>navigate("/documents")}

className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-8 rounded-xl shadow-2xl cursor-pointer hover:scale-105 transition"

>

<h2 className="text-white text-2xl font-bold mb-4">

🔒 Secure Storage

</h2>

<p className="text-green-400 text-3xl">

View Documents

</p>

</div>

<div

onClick={()=>navigate("/documents")}

className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-8 rounded-xl shadow-2xl cursor-pointer hover:scale-105 transition"

>

<h2 className="text-white text-2xl font-bold mb-4">

⚡ Browse Documents

</h2>

<p className="text-yellow-400 text-3xl">

Open Documents

</p>

</div>

</div>


<div className="mt-12">

<h2 className="text-white text-3xl font-bold mb-6">

📂 Recent Uploads

</h2>

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-6 rounded-xl shadow-2xl">

{

documents.length > 0 ?

(

documents.slice(0,5).map((doc)=>(

<p
key={doc._id}
className="text-white mb-3"
>

📄 {doc.file}

</p>

))

)

:

(

<p className="text-gray-400">

No documents uploaded yet

</p>

)

}

</div>

</div>

</div>

</div>

)

}

export default Dashboard