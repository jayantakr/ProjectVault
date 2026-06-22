const express = require("express")
const multer = require("multer")

const router = express.Router()

const {

registerUser,
loginUser,
getProfile,
getUsers,
updatePassword,
updateProfile

} = require("../controllers/authController")
const storage = multer.diskStorage({

destination:(req,file,cb)=>{

cb(null,"uploads/avatars")

},

filename:(req,file,cb)=>{

cb(
null,
Date.now()+"-"+file.originalname
)

}

})

const upload = multer({storage})

const {

protect,
adminOnly

}
=
require(
"../middleware/authMiddleware"
)

router.post(
"/register",
upload.single("avatar"),
registerUser
)

router.post("/login",loginUser)

router.get("/profile",protect,getProfile)

router.put(

"/update-password",

protect,

updatePassword

)

router.put(

"/update-profile",

protect,

upload.single("avatar"),

updateProfile

)

router.get(

"/admin",

protect,

adminOnly,

(req,res)=>{

res.json({

message:
"Welcome Admin"

})

}
)
router.get(
"/all",
getUsers
)

module.exports = router