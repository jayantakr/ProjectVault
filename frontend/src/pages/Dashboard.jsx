import {useEffect,useState}
from "react"

import axios from "axios"

import Sidebar
from "../components/Sidebar"

function Dashboard(){

const [stats,setStats]
=
useState({})

useEffect(()=>{

fetchStats()

},[])

const fetchStats =
async()=>{

const response =
await axios.get(

"http://localhost:5000/api/document/stats"

)

setStats(
response.data
)

}

return(

<div className="flex">

<Sidebar/>

<div className=
"flex-1 bg-slate-950 min-h-screen p-10">

<h1 className=
"text-white text-4xl font-bold mb-10">

Dashboard

<p className="text-gray-400 mb-8">

Welcome to ProjectVault Dashboard

</p>

</h1>

<div className=
"bg-slate-800 p-10 rounded-xl max-w-[400px]">

<h2 className=
"text-white text-3xl">

Documents

</h2>

<p className=
"text-blue-400 text-5xl mt-5">

{stats.totalDocuments}

</p>

</div>

</div>

</div>

)

}

export default Dashboard