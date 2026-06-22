import { useState } from "react"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

import Navbar from "../components/Navbar"

function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [showPassword,setShowPassword] = useState(false)

const navigate = useNavigate()

const handleLogin = async()=>{

if(!email){

toast.error("Please Enter Email")

return

}

if(!password){

toast.error("Please Enter Password")

return

}

try{

const response = await axios.post(

"http://localhost:5000/api/auth/login",

{
email,
password
}

)

toast.success(response.data.message)

localStorage.setItem(
"token",
response.data.token
)

navigate("/")

}

catch(error){

toast.error(

error?.response?.data?.message ||

"Login Failed"

)

}

}

return(

<>

<Navbar/>

<div className="flex justify-center mt-24">

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 shadow-2xl p-10 rounded-xl w-[420px]">

<h1 className="text-white text-3xl text-center mb-8">

Login

</h1>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
onKeyDown={(e)=>e.key==="Enter" && handleLogin()}
className="w-full p-3 rounded-lg mb-5 bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>

<div className="relative mb-5">

<input
type={showPassword ? "text" : "password"}
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
onKeyDown={(e)=>e.key==="Enter" && handleLogin()}
className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
/>

<button
type="button"
onClick={()=>setShowPassword(!showPassword)}
className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
>
{showPassword ? <FaEyeSlash size={20}/> : <FaEye size={20}/>}
</button>

</div>

<button
onClick={handleLogin}
className="bg-blue-600 hover:bg-blue-700 text-white w-full p-3 rounded-lg transition"
>

Login

</button>

</div>

</div>

</>

)

}

export default Login