const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true,
        trim:true,
        minlength:[3,"Name should contain atleast 3 charecter"]
    },
    email:{
        type:String,
        require:true,
        unique:true,
        trim:true,
        minlength:[3,"Mail should contain atleast 3 charecter"]
    },
    password:{
        type:String,
        require:true,
        minlength:[8,"Password should contain atleast 3 charecter"]
    },
    age:{
        type:Number,
        require:true,
    },
    role:{
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})
module.exports = mongoose.model("User",userSchema)