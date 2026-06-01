import { useState } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"

function Register(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleRegister = async()=>{

try{

const response = await axios.post(

"http://localhost:5000/api/auth/register",

{
name,
email,
password
}

)

alert(response.data.message)

}

catch(error){

alert(
error.response?.data?.message ||
"Register Failed"
)

}

}

return(

<>

<Navbar/>

<div className="flex justify-center mt-24">

<div className="bg-slate-800 p-10 rounded-xl w-[420px]">

<h1 className="text-white text-3xl text-center mb-8">

Register

</h1>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full p-3 rounded mb-5"
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full p-3 rounded mb-5"
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full p-3 rounded mb-5"
/>

<button
onClick={handleRegister}
className="bg-blue-600 text-white w-full p-3 rounded"
>

Register

</button>

</div>

</div>

</>

)

}

export default Register