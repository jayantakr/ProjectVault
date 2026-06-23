const Document = require("../models/Document")
const User = require("../models/User")

const uploadDocument = async(req,res)=>{

try{

const { title, description } = req.body

console.log(req.file)

if(!title){

return res.status(400).json({

message:"Please Enter Document Title"

})

}

if(!description){

return res.status(400).json({

message:"Please Enter Description"

})

}

if(!req.file){

return res.status(400).json({

message:"Please Select A File"

})

}

const file = req.file.filename

const newDocument =
await Document.create({

title,
description,
file,
user:req.user.id

})

res.status(201).json({

message:"Document Uploaded Successfully",

newDocument

})

}

catch(error){

res.status(500).json({

message:error.message

})

}

}

const getDocuments = async(req,res)=>{

try{

const documents = await Document.find({

user:req.user.id

})

res.status(200).json(documents)

}

catch(error){

res.status(500).json({

message:error.message

})

}

}
const deleteDocument = async(req,res)=>{

try{

await Document.findOneAndDelete({

_id:req.params.id,

user:req.user.id

})

res.status(200).json({

message:"Document Deleted Successfully"

})

}

catch(error){

res.status(500).json({
message:error.message
})

}

}

const searchDocuments =
async(req,res)=>{

try{

const keyword =
req.query.keyword

const documents =
await Document.find({

user:req.user.id,

title:{
$regex:keyword,
$options:"i"
}

})

res.status(200).json(
documents
)

}


catch(error){

res.status(500).json({

message:error.message

})

}

}
const dashboardStats =
async(req,res)=>{

try{

const totalDocuments =
await Document.countDocuments({

user:req.user.id

})

const totalUsers =
await User.countDocuments()

res.status(200).json({

totalDocuments,
totalUsers

})

}

catch(error){

res.status(500).json({

message:error.message

})

}

}
const updateDocument =
async(req,res)=>{

try{

const {title,description}
=
req.body

const updatedDocument =
await Document.findOneAndUpdate(
{
_id:req.params.id,
user:req.user.id
},

{
title,
description
},

{new:true}

)

res.status(200).json({

message:
"Document Updated Successfully",

updatedDocument

})

}

catch(error){

res.status(500).json({

message:error.message

})

}

}

module.exports = {

uploadDocument,
getDocuments,
deleteDocument,
searchDocuments,
dashboardStats,
updateDocument

}