import { Link } from "react-router-dom"
import { useState } from "react"

import {
FaHome,
FaUpload,
FaFileAlt,
FaUser,
FaSignOutAlt,
FaTachometerAlt
} from "react-icons/fa"

function Navbar(){

const [showMenu,setShowMenu] = useState(false)

const logout = ()=>{

localStorage.removeItem("token")

window.location.href="/login"

}

return(

<div className="bg-slate-900/70 backdrop-blur-lg border-b border-slate-700 text-white p-5 relative">

<div className="flex justify-between items-center">

<h1
className="text-3xl font-bold cursor-pointer hover:text-blue-400 transition"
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

<div className="absolute top-20 left-5 bg-slate-800 p-5 rounded-xl w-[250px] shadow-2xl border border-slate-700">

<div className="flex flex-col gap-5">

<Link
to="/dashboard"
className="flex items-center gap-3 hover:text-blue-400"
>
<FaTachometerAlt />
Dashboard
</Link>

<Link
to="/upload"
className="flex items-center gap-3 hover:text-green-400"
>
<FaUpload />
Upload Documents
</Link>

<Link
to="/"
className="flex items-center gap-3 hover:text-yellow-400"
>
<FaHome />
Home
</Link>

<Link
to="/documents"
className="flex items-center gap-3 hover:text-cyan-400"
>
<FaFileAlt />
Documents
</Link>

<Link
to="/profile"
className="flex items-center gap-3 hover:text-purple-400"
>
<FaUser />
Profile
</Link>

<button
onClick={logout}
className="flex items-center gap-3 hover:text-red-400"
>
<FaSignOutAlt />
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