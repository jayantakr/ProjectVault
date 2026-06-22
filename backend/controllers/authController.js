const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const registerUser = async(req,res)=>{

try{

const {name,email,password} = req.body

let avatar = ""

if(req.file){

avatar = req.file.filename

}

const userExists = await User.findOne({email})

if(userExists){

return res.status(400).json({
message:"User already exists"
})

}

const hashedPassword = await bcrypt.hash(password,10)

const user = await User.create({

name,
email,
password:hashedPassword,
avatar

})

res.status(201).json({

message:"User Registered Successfully"

})

}

catch(error){

res.status(500).json({
message:error.message
})

}

}
const getUsers = async(req,res)=>{

try{

const users = await User.find()

res.status(200).json(users)

}

catch(error){

res.status(500).json({

message:error.message

})

}

}


const loginUser = async(req,res)=>{

try{

const {email,password} = req.body

const user = await User.findOne({email})

if(!user){

return res.status(400).json({
message:"Invalid Email"
})

}

const isMatch = await bcrypt.compare(
password,
user.password
)

if(!isMatch){

return res.status(400).json({
message:"Wrong Password"
})

}

const token = jwt.sign(

{

id:user._id,

role:user.role

},

process.env.JWT_SECRET,

{

expiresIn:"1d"

}

)

res.status(200).json({

message:"Login Successful",

token

})

}

catch(error){

res.status(500).json({
message:error.message
})

}

}

const getProfile =
async(req,res)=>{

try{

const user =
await User.findById(
req.user.id
).select("-password")

res.status(200).json(user)

}

catch(error){

res.status(500).json({
message:error.message
})

}

}
const updatePassword = async(req,res)=>{

try{

const {currentPassword,newPassword} = req.body

const user = await User.findById(req.user.id)

const isMatch = await bcrypt.compare(

currentPassword,

user.password

)

if(!isMatch){

return res.status(400).json({

message:"Current Password Incorrect"

})

}

const hashedPassword = await bcrypt.hash(

newPassword,

10

)

user.password = hashedPassword

await user.save()

res.status(200).json({

message:"Password Updated Successfully"

})

}

catch(error){

res.status(500).json({

message:error.message

})

}

}
const updateProfile = async(req,res)=>{

try{

const user = await User.findById(req.user.id)

if(!user){

return res.status(404).json({
message:"User Not Found"
})

}

user.name = req.body.name || user.name
user.email = req.body.email || user.email

if(req.file){

user.avatar = req.file.filename

}

await user.save()

res.status(200).json({

message:"Profile Updated Successfully",
user

})

}

catch(error){

res.status(500).json({
message:error.message
})

}

}

module.exports = {

registerUser,
loginUser,
getProfile,
getUsers,
updatePassword,
updateProfile

}