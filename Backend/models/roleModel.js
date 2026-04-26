const mongoose = require("mongoose")

const roleSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    role:{
        type:String,
        default:"user",
        enum:["admin","user"]
    },
    track:{
        type:String,
        default:"MERN stack",
        enum:["React Native","MERN stack"]
    }
}, {timestamps: true})

module.exports = mongoose.model("role",roleSchema)