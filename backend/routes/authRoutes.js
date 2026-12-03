const express = require("express")
const router = express.Router()
const {registerUser, loginUser} = require("../controller/authController")

router.post("/register",registerUser)
router.post("/loginuser",loginUser)

module.exports = router