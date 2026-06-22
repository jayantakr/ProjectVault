import { useEffect,useState } from "react"
import axios from "axios"
import Sidebar from "../components/Sidebar"

function Users(){

const [users,setUsers] = useState([])

useEffect(()=>{

fetchUsers()

},[])

const fetchUsers = async()=>{

const response = await axios.get(

"http://localhost:5000/api/auth/all"

)

setUsers(response.data)

}

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 p-10 bg-slate-950 min-h-screen">

<h1 className="text-white text-4xl mb-8">

Users

</h1>

<div className="grid gap-5">

{

users.map((user)=>(

<div
key={user._id}
className="bg-slate-800 p-5 rounded-xl"
>

<h2 className="text-white text-xl">

{user.name}

</h2>

<p className="text-gray-400">

{user.email}

</p>

</div>

))

}

</div>

</div>

</div>

)

}

export default Users