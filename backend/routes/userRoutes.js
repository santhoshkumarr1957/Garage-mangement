const express = require("express")
const router = express.Router()

const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const { getUsers, getUserbyId, updateuserid } = require("../controller/userController")

router.get("/getusers",authmiddleware,authorizedrole("admin"),getUsers)
router.get("/getuserbyid",authmiddleware,getUserbyId)
router.patch("/updateuserbyid",authmiddleware,authorizedrole("admin"),updateuserid)
module.exports = router