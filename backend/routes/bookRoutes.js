const express = require("express");
const multer = require("multer");

const {
uploadBook
} = require("../controllers/bookController");

const router = express.Router();

const storage = multer.diskStorage({
destination:(req,file,cb)=>{
cb(null,"uploads/");
},
filename:(req,file,cb)=>{
cb(null,Date.now()+"-"+file.originalname);
}
});

const upload = multer({storage});

router.post(
"/upload",
upload.single("bookFile"),
uploadBook
);

module.exports = router;