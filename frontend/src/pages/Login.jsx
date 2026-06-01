import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

import Navbar from "../components/Navbar"

function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleLogin = async()=>{

try{

const response = await axios.post(

"http://localhost:5000/api/auth/login",

{
email,
password
}

)

alert(response.data.message)

localStorage.setItem(
"token",
response.data.token
)

navigate("/")

}

catch(error){

alert(error.response.data.message)

}

}

return(

<>

<Navbar/>

<div className="flex justify-center mt-24">

<div className="bg-slate-800 p-10 rounded-xl w-[420px]">

<h1 className="text-white text-3xl text-center mb-8">

Login

</h1>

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
onClick={handleLogin}
className="bg-blue-600 text-white w-full p-3 rounded"
>

Login

</button>

</div>

</div>

</>

)

}

export default Login