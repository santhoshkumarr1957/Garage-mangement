const express = require("express")
const router = express.Router()

const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const { getUsers, getUserbyId } = require("../controller/userController")

router.get("/getusers",authmiddleware,authorizedrole("admin"),getUsers)
router.get("/getuserbyid",authmiddleware,getUserbyId)

module.exports = router