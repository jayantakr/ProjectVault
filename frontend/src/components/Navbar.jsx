import { Link } from "react-router-dom"
import { useState } from "react"

function Navbar(){

const [showMenu,setShowMenu] = useState(false)

const logout = ()=>{

localStorage.removeItem("token")

window.location.href="/login"

}

return(

<div className="bg-slate-900 text-white p-5 relative">

<div className="flex justify-between items-center">

<h1
className="text-3xl font-bold cursor-pointer"
onClick={()=>setShowMenu(!showMenu)}
>

ProjectVault

</h1>

<div className="flex gap-6">

<Link to="/">Home</Link>

<Link to="/login">Login</Link>

<Link to="/register">Register</Link>

</div>

</div>

{

showMenu && (

<div className="absolute top-20 left-5 bg-slate-800 p-5 rounded-xl w-[230px] shadow-xl">

<div className="flex flex-col gap-5">

<Link to="/dashboard">

Dashboard

</Link>

<Link to="/upload">

Upload Documents

</Link>

<Link to="/">

Home

</Link>

<Link to="/documents">

Documents

</Link>

<Link to="/profile">

Profile

</Link>

<button
onClick={logout}
className="text-left"
>

Logout

</button>

</div>

</div>

)

}

</div>

)

}

export default Navbar