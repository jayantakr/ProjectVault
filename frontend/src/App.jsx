import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Upload from "./pages/Upload"
import Documents from "./pages/Documents"
import ProtectedRoute from "./components/ProtectedRoute"
import Profile from "./pages/Profile"
import Users from "./pages/Users"

function App(){

  return(

<BrowserRouter>

<Routes>

<Route
path="/"
element={
<ProtectedRoute>
<Home/>
</ProtectedRoute>
}
/>

<Route path="/login" element={<Login/>} />

<Route path="/register" element={<Register/>} />

<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}
/>

<Route
path="/upload"
element={
<ProtectedRoute>
<Upload/>
</ProtectedRoute>
}
/>

<Route
path="/documents"
element={
<ProtectedRoute>
<Documents/>
</ProtectedRoute>
}
/>

<Route
path="/profile"
element={
<ProtectedRoute>
<Profile/>
</ProtectedRoute>
}
/>

<Route
path="/users"
element={
<ProtectedRoute>
<Users/>
</ProtectedRoute>
}
/>

</Routes>

  <ToastContainer />

</BrowserRouter>

  )

}

export default App