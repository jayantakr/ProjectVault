import { Link } from "react-router-dom"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

function Home(){

const navigate = useNavigate()

useEffect(()=>{

const token = localStorage.getItem("token")

if(!token){

toast.error("Please Login First")

navigate("/login")

}

},[])

return(

<div className="min-h-screen bg-slate-950 text-white">


<div className="text-center pt-24 pb-20 px-6">

<h1 className="text-6xl font-bold mb-6">

Secure Document Management Platform

</h1>

<p className="text-gray-400 text-xl max-w-3xl mx-auto mb-10">

Store, Search, Upload and Manage Documents Securely with ProjectVault.

</p>

<div className="flex justify-center gap-6">

<Link
to="/dashboard"
className="bg-blue-600 px-8 py-3 rounded-lg hover:bg-blue-500"
>

View Dashboard

</Link>

<Link
to="/upload"
className="bg-green-600 px-8 py-3 rounded-lg hover:bg-green-500"
>

Upload Document

</Link>

</div>

</div>


<div className="grid md:grid-cols-3 gap-8 px-10 pb-20">

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-8 rounded-xl shadow-2xl">

<h2 className="text-2xl font-bold mb-4">

📂 Upload & Store

</h2>

<p className="text-gray-400">

Upload and manage your documents securely.

</p>

</div>

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-8 rounded-xl shadow-2xl">

<h2 className="text-2xl font-bold mb-4">

🔍 Smart Search

</h2>

<p className="text-gray-400">

Quickly search documents using keywords.

</p>

</div>

<div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 p-8 rounded-xl shadow-2xl">

<h2 className="text-2xl font-bold mb-4">

🛡 Secure Access

</h2>

<p className="text-gray-400">

JWT Authentication keeps your data secure.

</p>

</div>

</div>


<div className="grid md:grid-cols-4 gap-6">

<div className="bg-blue-600 p-6 rounded-xl text-center">

<h2 className="text-3xl font-bold">

📄 Document Upload

</h2>

<p className="mt-2">

Upload project documents easily

</p>

</div>

<div className="bg-green-600 p-6 rounded-xl text-center">

<h2 className="text-3xl font-bold">

🔍 Smart Search

</h2>

<p className="mt-2">

Search documents instantly

</p>

</div>

<div className="bg-purple-600 p-6 rounded-xl text-center">

<h2 className="text-3xl font-bold">

🔒 JWT Security

</h2>

<p className="mt-2">

Protected user authentication

</p>

</div>

<div className="bg-red-600 p-6 rounded-xl text-center">

<h2 className="text-3xl font-bold">

📂 Document Management

</h2>

<p className="mt-2">

Edit and delete documents

</p>

</div>

</div>


<div className="pb-20 px-10">

<h2 className="text-4xl font-bold text-center mb-10">

Why Choose ProjectVault?

</h2>

<div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">

<div className="bg-slate-800/70 p-6 rounded-xl">

✓ Secure Document Storage

</div>

<div className="bg-slate-800/70 p-6 rounded-xl">

✓ Smart Search System

</div>

<div className="bg-slate-800/70 p-6 rounded-xl">

✓ Easy Upload & Download

</div>

<div className="bg-slate-800/70 p-6 rounded-xl">

✓ JWT Authentication Security

</div>

</div>

</div>


<footer className="bg-slate-900/70 backdrop-blur-lg border-t border-slate-700 py-8 text-center">

<h2 className="text-white text-2xl font-bold">

ProjectVault

</h2>

<p className="text-gray-400 mt-2">

Secure Document Management System

</p>

<p className="text-gray-500 mt-3">

© 2026 All Rights Reserved

</p>

</footer>

</div>

)

}

export default Home