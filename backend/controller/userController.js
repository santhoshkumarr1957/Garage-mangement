const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const registerUser = async(req, res) =>{
    try{
        console.log("inside try")
        const { name, email, password, age} = req.body
        console.log("before missing")

        /*if(!name || !age|| !email || !password){
            return res.status(400).json({
                success:false,
                message:"fields are missing",
                
            }) 
        }*/


        const existinguser = await User.findOne({email})
        console.log(existinguser)
        
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"user already exists",
                exist:true,
                
            })
        }
        
        const hp = await bcrypt.hash(password,10)
        const data = new User({
            name,
            email,
            password:hp,
            age
        })
        console.log("inside try", data)
        
        console.log("before missing")
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        if(error.message === "ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            })
        }
        if(error.code === 11000){
            return res.status(500).json({
                success:false,
                message:"Mail already exist"
            })
        }
        
        
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}
const loginUser=async(req,res)=>{
    try
    {
        const {email,password}=req.body
        const user=await User.findOne({email})
        if(!user)
        {
            return res.status(400).json({
                success:false,
                message:"The user not found"
            })
        }
        const v = await bcrypt.compare(
            password,user.password
        )

        if(!v)
        {
            return res.status(400).json({
                success:false,
                message:"The password is wrong"
            })
        }
       const token = jwt.sign({
        id:user._id,
        role:"user"
       },process.env.JWT_SECRET,{
        expiresIn:"1d"
       }
    )
        return res.status(200).json({
          success:true,
          message:"the login successful",
          token:token, 
          userdata:{
            id:user._id,
            token:token, 
            name:user.name,
            email:user.email, 
            age:user.age}
        })
    }
    catch(error){
        console.log(error)
    }
}

const getUsers = async(req,res)=>{
    try{
        const user = await User.find().select("-password")
        
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:user
        })
        
    }catch(error){
        res.status(500).json({
            success:false,
            message:"data fetch failed"
        })
    }
}

module.exports = {registerUser , loginUser , getUsers}