const express = require("express")

const router = express.Router()

const multer = require("multer")

const { protect } = require("../middleware/authMiddleware")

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

protect,

upload.single("file"),

uploadDocument

)
router.get(
"/all",
protect,
getDocuments
)

router.delete(
"/delete/:id",
protect,
deleteDocument
)

router.get(
"/search",
protect,
searchDocuments
)


router.get(
"/stats",
protect,
dashboardStats
)

router.put(
"/update/:id",
protect,
updateDocument
)
module.exports = router