const express = require("express")
const cors = require("cors")
const app = express()
app.use(cors())
app.use(express.json())



const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const errorhandling =require("./middleware/errorhandlingmiddleware")
const userRoutes=require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")


app.use("/api/users",userRoutes)
app.use("/api/auth",authRoutes)
app.use(errorhandling)

app.get("/api/get", (req, res) => {
  res.json({ message: "API is working" });
});

app.listen(5000,()=>{
    console.log("server running on 5000 port")
    console.log("done")
})