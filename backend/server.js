const express = require("express")
const cors = require("cors")
const app = express()

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const limiter = require("./middleware/ratelimitmiddleware")
const errorhandling =require("./middleware/errorhandlingmiddleware")
const userRoutes=require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")

const allowedorigins = [
  "http://localhost:5173","https://garage-mangement.vercel.app/"
]


const corsOptions = {
  origin:function(origin,callback){
    if(!origin){
      return callback(null,true)
    }
    if(allowedorigins.includes(origin)){
      callback(null,true)
    }else{
      callback(new Error("Not allowed by CORS"))
    }
  },
  methods : ["GET","POST","PUT","DELETE","PATCH"],
  allowedHeaders : ["Content-type", "Authorization"]
} 

app.use(cors(corsOptions))
app.use(express.json())

app.use("/api/users",userRoutes)
app.use("/api/auth",limiter,authRoutes)
app.use(errorhandling)

app.get("/api/get", (req, res) => {
  res.json({ message: "API is working" });
});

app.listen(5000,()=>{
    console.log("server running on 5000 port")
    console.log("done")
})