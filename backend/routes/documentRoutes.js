const express = require("express")

const router = express.Router()

const multer = require("multer")

const {

uploadDocument,
getDocuments,
deleteDocument,
searchDocuments,
dashboardStats,
updateDocument

}
=
require("../controllers/documentController")

const storage = multer.diskStorage({

destination:(req,file,cb)=>{

cb(null,"uploads/")
},

filename:(req,file,cb)=>{

cb(
null,
Date.now()+"-"+file.originalname
)

}

})

const upload = multer({storage})

router.post(

"/upload",

upload.single("file"),

uploadDocument

)
router.get(
"/all",
getDocuments
)

router.delete(
"/delete/:id",
deleteDocument
)

router.get(
"/search",
searchDocuments
)

router.get(
"/stats",
dashboardStats
)

router.put(
"/update/:id",
updateDocument
)
module.exports = router