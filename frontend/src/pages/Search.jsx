import {useState} from "react"
import axios from "axios"
import Sidebar from "../components/Sidebar"

function Search(){

const [keyword,setKeyword] = useState("")
const [documents,setDocuments] = useState([])

const searchDocument = async()=>{

const response = await axios.get(

`http://localhost:5000/api/document/search?keyword=${keyword}`

)

setDocuments(response.data)

}

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 p-10 bg-slate-950 min-h-screen">

<h1 className="text-white text-4xl mb-8">

Search Documents

</h1>

<input
type="text"
placeholder="Search..."
value={keyword}
onChange={(e)=>setKeyword(e.target.value)}
className="p-3 rounded w-full mb-4"
/>

<button
onClick={searchDocument}
className="bg-blue-600 text-white px-5 py-2 rounded"
>

Search

</button>

{
documents.map((doc)=>(

<div
key={doc._id}
className="bg-slate-800 p-4 rounded mt-4 text-white"
>

{doc.title}

</div>

))
}

</div>

</div>

)

}

export default Search