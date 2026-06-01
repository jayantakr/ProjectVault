import {useEffect,useState}
from "react"

import axios from "axios"

import Sidebar
from "../components/Sidebar"

function Profile(){

const [user,setUser]
=
useState({})

useEffect(()=>{

fetchProfile()

},[])

const fetchProfile =
async()=>{

try{

const token =
localStorage.getItem("token")

const response =
await axios.get(

"http://localhost:5000/api/auth/profile",

{

headers:{

Authorization:token

}

}

)

setUser(
response.data
)

}

catch(error){

console.log(error)

}

}

return(

<div className="flex">

<Sidebar/>

<div className=
"flex-1 bg-slate-950 min-h-screen p-10">

<h1 className=
"text-white text-4xl font-bold mb-10">

My Profile

</h1>

<div className=
"bg-slate-800 p-8 rounded-xl max-w-[500px]">

<h2 className=
"text-white text-2xl mb-5">

User Details

</h2>

<p className="text-gray-300">

Name: {user.name}

</p>

<p className=
"text-gray-300 mt-4">

Email: {user.email}

</p>

</div>

</div>

</div>

)

}

export default Profile