import { Link, useNavigate } from "react-router-dom"

import {
FaHome,
FaUpload,
FaFileAlt,
FaUser,
FaSignOutAlt,
FaTachometerAlt
} from "react-icons/fa"
import { toast } from "react-toastify"

function Sidebar(){

const navigate = useNavigate()

const handleLogout = ()=>{

localStorage.removeItem("token")

toast.success("Logout Successfully")

setTimeout(()=>{

navigate("/login")

},1000)

}

return(

<div className="bg-slate-900/80 backdrop-blur-xl border-r border-slate-700 w-[260px] min-h-screen p-8">

<h1 className="text-white text-3xl font-bold mb-12">

ProjectVault

</h1>

<div className="flex flex-col gap-6">

<Link
to="/dashboard"
className="text-white flex items-center gap-3 hover:text-blue-400 transition"
>
<FaTachometerAlt />
Dashboard
</Link>

<Link
to="/upload"
className="text-white flex items-center gap-3 hover:text-green-400 transition"
>
<FaUpload />
Upload Documents
</Link>

<Link
to="/"
className="text-white flex items-center gap-3 hover:text-yellow-400 transition"
>
<FaHome />
Home
</Link>

<Link
to="/documents"
className="text-white flex items-center gap-3 hover:text-cyan-400 transition"
>
<FaFileAlt />
Documents
</Link>

<Link
to="/profile"
className="text-white flex items-center gap-3 hover:text-purple-400 transition"
>
<FaUser />
Profile
</Link>

<button
onClick={handleLogout}
className="text-red-500 text-left flex items-center gap-3 hover:text-red-400 transition"
>
<FaSignOutAlt />
Logout
</button>

</div>

</div>

)

}

export default Sidebar