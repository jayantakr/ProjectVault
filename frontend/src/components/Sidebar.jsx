import { Link,useNavigate } from "react-router-dom"

function Sidebar(){

  const navigate = useNavigate()

  const logout = ()=>{

    localStorage.removeItem("token")

    alert("Logout Successful")

    navigate("/login")

  }

  return(

    <div className="bg-slate-900 w-[260px] min-h-screen p-8">

      <h1 className="text-white text-3xl font-bold mb-12">

        ProjectVault

      </h1>

      <div className="flex flex-col gap-6">

        <Link
          to="/dashboard"
          className="text-white"
        >
          Dashboard
        </Link>

        <Link
          to="/upload"
          className="text-white"
        >
          Upload Documents
        </Link>

        <Link
          to="/"
          className="text-white"
        >
          Home
        </Link>

        <Link
          to="/documents"
          className="text-white"
        >
          Documents
        </Link>

        <Link
          to="/profile"
          className="text-white"
        >
          Profile
        </Link>

        <button

          onClick={logout}

          className=
          "text-red-500 text-left"

        >

          Logout

        </button>

      </div>

    </div>

  )

}

export default Sidebar