const jwt = require("jsonwebtoken")

const protect = (req,res,next)=>{

try{

console.log(
"Authorization Header:",
req.headers.authorization
)

const authHeader =
req.headers.authorization

if(!authHeader){

return res.status(401).json({
message:"No Token Found"
})

}

const token =
authHeader.startsWith("Bearer ")
? authHeader.split(" ")[1]
: authHeader

const decoded =
jwt.verify(
token,
process.env.JWT_SECRET
)

req.user = decoded

next()

}

catch(error){

res.status(401).json({

message:"Unauthorized Access"

})

}

}

const adminOnly =
(req,res,next)=>{

if(

req.user.role
!== "admin"

){

return res.status(403).json({

message:
"Admin Access Only"

})

}

next()

}

module.exports = {

protect,
adminOnly

}