const express = require("express")
const router = express.Router()

const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const { getUsers, getUserbyId, updateuserid, uploadProfilePic, getProfilePic } = require("../controller/userController")
const upload = require("../middleware/uploadmiddleware")

router.get("/getusers",authmiddleware,authorizedrole("admin"),getUsers)
router.get("/getuserbyid",authmiddleware,getUserbyId)
router.patch("/updateuserbyid",authmiddleware,authorizedrole("admin"),updateuserid)

router.post("/uploadprofilephoto",authmiddleware,upload.single("profilePhoto"),uploadProfilePic)
router.get("/getprofilephoto",authmiddleware,getProfilePic)

module.exports = router