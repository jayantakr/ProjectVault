import {useEffect,useState}
from "react"

import axios from "axios"

import Sidebar
from "../components/Sidebar"

import { toast } from "react-toastify"

function Profile(){

const [user,setUser]
=
useState({})

const [isEditing,setIsEditing] = useState(false)

const [name,setName] = useState("JAYANTA KUMAR KAMILA")

const [email,setEmail] = useState("jkk@gmail.com")

const [currentPassword,setCurrentPassword] = useState("")

const [newPassword,setNewPassword] = useState("")

const [confirmPassword,setConfirmPassword] = useState("")

const [avatarFile,setAvatarFile] = useState(null)

const [stats,setStats] = useState({

totalDocuments:0,
totalUsers:0

})

const [documents,setDocuments] = useState([])

useEffect(()=>{

fetchProfile()

fetchProfileStats()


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

setUser(response.data)

setName(response.data.name)
setEmail(response.data.email)

}

catch(error){

console.log(error)

}

}

const fetchProfileStats = async()=>{

try{

const token = localStorage.getItem("token")

const statsResponse = await axios.get(

"http://localhost:5000/api/document/stats",

{
headers:{
Authorization:token
}
}

)

setStats(statsResponse.data)

const documentsResponse = await axios.get(

"http://localhost:5000/api/document/all",

{
headers:{
Authorization:token
}
}

)

setDocuments(documentsResponse.data)

}

catch(error){

console.log(error)

}

}

const handleSaveProfile = async()=>{

try{

const token = localStorage.getItem("token")

const formData = new FormData()

formData.append("name",name)
formData.append("email",email)

if(avatarFile){

formData.append("avatar",avatarFile)

}

await axios.put(

"http://localhost:5000/api/auth/update-profile",

formData,

{
headers:{
Authorization:token,
"Content-Type":"multipart/form-data"
}
}

)

toast.success(
"Profile Updated Successfully"
)

fetchProfile()

setIsEditing(false)

}

catch(error){

toast.error(
error?.response?.data?.message ||
"Profile Update Failed"
)

}

}

const handleUpdatePassword = async()=>{

try{

if(!currentPassword){

toast.error("Please Enter Current Password")

return

}

if(!newPassword){

toast.error("Please Enter New Password")

return

}

if(newPassword !== confirmPassword){

toast.error("Passwords do not match")

return

}

const token = localStorage.getItem("token")

await axios.put(

"http://localhost:5000/api/auth/update-password",

{

currentPassword,
newPassword

},

{

headers:{
Authorization:token
}

}

)

toast.success(
"Password Updated Successfully. Please Login Again"
)

setCurrentPassword("")
setNewPassword("")
setConfirmPassword("")

setTimeout(()=>{

localStorage.removeItem("token")

window.location.href="/login"

},2000)

}

catch(error){

toast.error(

error?.response?.data?.message ||

"Password Update Failed"

)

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
"bg-slate-800/70 backdrop-blur-lg border border-slate-700 shadow-2xl p-8 rounded-xl max-w-[500px]">

<div className="flex flex-col items-center mb-6">

{user?.avatar ? (

<img
src={`http://localhost:5000/uploads/avatars/${user.avatar}`}
alt="Profile"
className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
/>

) : (

<div className="w-32 h-32 rounded-full bg-slate-700 flex items-center justify-center text-5xl">

👤

</div>

)}

<h2 className="text-white text-2xl font-bold mt-4">

{name}

</h2>

<p
className={
user?.role === "admin"
?
"text-yellow-400"
:
"text-blue-400"
}
>

{
user?.role === "admin"
?
"👑 Admin"
:
"👤 User"
}

</p>

</div>

<button
onClick={()=>setIsEditing(!isEditing)}
className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
>

{isEditing ? "Cancel" : "Edit Profile"}

</button>

{
isEditing && (

<div className="mt-6">

<div className="mb-6">

<label className="text-white block mb-2">

Upload Avatar

</label>

<input
type="file"
accept="image/png,image/jpeg"
onChange={(e)=>{

const file = e.target.files[0]

if(file){

setAvatarFile(file)

}

}}
className="w-full bg-white text-black p-3 rounded-lg"
/>

</div>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full bg-white text-black p-3 rounded-lg mb-4"
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full bg-white text-black p-3 rounded-lg mb-4"
/>


<h3 className="text-white text-xl font-semibold mt-6 mb-4">

🔐 Change Password

</h3>

<input
type="password"
placeholder="Current Password"
value={currentPassword}
onChange={(e)=>setCurrentPassword(e.target.value)}
className="w-full bg-white text-black p-3 rounded-lg mb-4"
/>

<input
type="password"
placeholder="New Password"
value={newPassword}
onChange={(e)=>setNewPassword(e.target.value)}
className="w-full bg-white text-black p-3 rounded-lg mb-4"
/>

<input
type="password"
placeholder="Confirm Password"
value={confirmPassword}
onChange={(e)=>setConfirmPassword(e.target.value)}
className="w-full bg-white text-black p-3 rounded-lg mb-4"
/>

<button
onClick={handleUpdatePassword}
className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg mb-4"
>
Update Password
</button>

<button
onClick={handleSaveProfile}
className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
>

Save Changes

</button>
</div>

)
}

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 shadow-2xl rounded-xl p-6 mt-6">

<h2 className="text-white text-2xl font-bold mb-6">

📋 Account Information

</h2>

<div className="space-y-5">

<div>

<p className="text-gray-400">

Name

</p>

<p className="text-white text-lg font-semibold">

{name}

</p>

</div>

<div>

<p className="text-gray-400">

Email

</p>

<p className="text-white text-lg font-semibold">

{email}

</p>

</div>

<div>

<p className="text-gray-400">

Role

</p>

<p
className={
user?.role === "admin"
?
"text-yellow-400 text-lg font-semibold"
:
"text-blue-400 text-lg font-semibold"
}
>

{
user?.role === "admin"
?
"👑 Admin"
:
"👤 User"
}

</p>

</div>

<div>

<p className="text-gray-400">

Joined

</p>

<p className="text-white text-lg font-semibold">

{
user?.createdAt
? new Date(user.createdAt).toLocaleDateString()
: "Not Available"
}

</p>

</div>

</div>

</div>

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 shadow-2xl rounded-xl p-6 mt-6">

<h2 className="text-white text-2xl font-bold mb-6">

📊 Profile Statistics

</h2>

<div className="space-y-5">

<div>

<p className="text-gray-400">

📄 Documents Uploaded

</p>

<p className="text-blue-400 text-2xl font-bold">

{stats.totalDocuments || 0}

</p>

</div>

<div>

<p className="text-gray-400">

🕒 Last Upload

</p>

<p className="text-white text-lg font-semibold">

{
documents.length > 0
? documents[documents.length - 1].file
: "No Documents Uploaded"
}

</p>

</div>

<div>

<p className="text-gray-400">

👥 Total Users

</p>

<p className="text-green-400 text-2xl font-bold">

{stats.totalUsers || 0}

</p>

</div>


</div>

</div>

</div>

</div>

</div>

)

}

export default Profile