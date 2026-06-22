import { useState } from "react"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import axios from "axios"
import { toast } from "react-toastify"
import Navbar from "../components/Navbar"
function Register(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [confirmPassword,setConfirmPassword] = useState("")
const [showPassword,setShowPassword] = useState(false)
const [showConfirmPassword,setShowConfirmPassword] = useState(false)
const [passwordStrength,setPasswordStrength] = useState("")
const [avatar,setAvatar] = useState(null)

const checkPasswordStrength = (password)=>{

let strength = 0

if(password.length >= 8){
strength++
}

if(/[A-Z]/.test(password)){
strength++
}

if(/[a-z]/.test(password)){
strength++
}

if(/[0-9]/.test(password)){
strength++
}

if(/[!@#$%^&*(),.?":{}|<>]/.test(password)){
strength++
}

if(strength <= 2){

setPasswordStrength("Weak")

}
else if(strength <= 4){

setPasswordStrength("Medium")

}
else{

setPasswordStrength("Strong")

}

}

const handleRegister = async()=>{

if(!name){

toast.error("Please Enter Name")

return

}

if(!email){

toast.error("Please Enter Email")

return

}

if(!password){

toast.error("Please Enter Password")

return

}

if(!confirmPassword){

toast.error("Please Confirm Password")

return

}

if(password !== confirmPassword){

toast.error("Passwords do not match")

return

}

try{

const formData = new FormData()

formData.append("name", name)
formData.append("email", email)
formData.append("password", password)
formData.append("avatar", avatar)

const response = await axios.post(

"http://localhost:5000/api/auth/register",

formData

)

toast.success(response.data.message)

setTimeout(()=>{

window.location.href="/login"

},1500)

}

catch(error){

toast.error(
error.response?.data?.message ||
"Register Failed"
)

}

}

return(

<>

<Navbar/>

<div className="flex justify-center mt-24">

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 shadow-2xl p-10 rounded-xl w-[420px]">

<h1 className="text-white text-3xl text-center mb-8">

Register

</h1>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full p-3 rounded-lg mb-5 bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full p-3 rounded-lg mb-5 bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>

<div className="mb-5">

<label className="text-white block mb-2">

👤 Upload Profile Photo

</label>

<input
type="file"
accept="image/png,image/jpeg,image/jpg"
onChange={(e)=>setAvatar(e.target.files[0])}
className="w-full p-3 rounded-lg bg-white text-black"
/>

</div>

{
avatar && (

<div className="flex justify-center mb-5">

<img
src={URL.createObjectURL(avatar)}
alt="Avatar Preview"
className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
/>

</div>

)
}

<div className="relative mb-5">

<input
type={showPassword ? "text" : "password"}
placeholder="Password"
value={password}
onChange={(e)=>{

setPassword(e.target.value)

checkPasswordStrength(e.target.value)

}}
className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
/>

<button
type="button"
onClick={()=>setShowPassword(!showPassword)}
className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
>

{
showPassword
?
<FaEyeSlash size={20}/>
:
<FaEye size={20}/>
}

</button>

</div>

<div className="mb-5">

<p className="text-white font-semibold">

Password Strength:

{" "}

<span
className={
passwordStrength === "Weak"
? "text-red-500"
: passwordStrength === "Medium"
? "text-yellow-400"
: "text-green-500"
}
>

{passwordStrength}

{
passwordStrength === "Weak"
&& " 🔴"
}

{
passwordStrength === "Medium"
&& " 🟡"
}

{
passwordStrength === "Strong"
&& " 🟢"
}

</span>

</p>

</div>

<div className="bg-slate-900 p-4 rounded-lg mb-5">

<p
className={
/[A-Z]/.test(password)
?
"text-green-400"
:
"text-red-400"
}
>
✔ Uppercase Letter (A-Z)
</p>

<p
className={
/[a-z]/.test(password)
?
"text-green-400"
:
"text-red-400"
}
>
✔ Lowercase Letter (a-z)
</p>

<p
className={
/[0-9]/.test(password)
?
"text-green-400"
:
"text-red-400"
}
>
✔ Number (0-9)
</p>

<p
className={
/[!@#$%^&*(),.?":{}|<>]/.test(password)
?
"text-green-400"
:
"text-red-400"
}
>
✔ Special Character (@,#,$,%,&)
</p>

<p
className={
password.length >= 8
?
"text-green-400"
:
"text-red-400"
}
>
✔ Minimum 8 Characters
</p>

</div>

<div className="relative mb-5">

<input
type={showConfirmPassword ? "text" : "password"}
placeholder="Confirm Password"
value={confirmPassword}
onChange={(e)=>setConfirmPassword(e.target.value)}
className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
/>

<button
type="button"
onClick={()=>setShowConfirmPassword(!showConfirmPassword)}
className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
>

{
showConfirmPassword
?
<FaEyeSlash size={20}/>
:
<FaEye size={20}/>
}

</button>

</div>

<button
onClick={handleRegister}
className="bg-blue-600 hover:bg-blue-700 text-white w-full p-3 rounded-lg transition"
>

Register

</button>

</div>

</div>

</>

)

}

export default Register