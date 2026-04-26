const roleSchema = require("../models/roleModel")
require("dotenv").config()
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const signUp = async (req,res) => {
    try{
        const {name,email,password,track} = req.body
        if (!name || !email || !password){
            return res.status(400).json({message: "Please, fill the all required fields"})
        }
        const hash = await bcrypt.hash(password, 10)
        const createUser = await roleSchema.create({
            name,
            email,
            password:hash,
            track,
        })
        if (!createUser){
            return res.status(400).json({message: "User is not created"})
        }
        res.status(200).json({message: "User is created successfully", user:createUser})

    }catch(err){
        res.status(400).json({msg:"Something went wrong", error:err.message})
    }
}

const logIn = async(req,res) => {
    try{
        const {email, password} = req.body 
        if (!email || !password){
            return res.status(400).json({message: "Please, fill the all required fields"})
        }
        const user = await roleSchema.findOne({email}).select("+password")
        if(!user){
            return res.status(404).json({message: "User is not found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message: "InValid password"})
        }
        const token = jwt.sign({email: email,name: user.name,role: user.role,id: user._id},process.env.JWTSECRETKEY,{expiresIn:"1d"})
        const userData = await roleSchema.findOne({email}).select("-password")
        res.status(200).json({message: "user is successfully logged in", user:userData, token:token})
    }catch(err){
        res.status(400).json({msg:"Something went wrong", error:err.message})
    }
}
const allUsers = async(req,res) => {
    try{
        const users = await roleSchema.find()
        res.status(200).json({message: "Users retrieved successfully", users})
    }catch(err){
        res.status(400).json({msg:"Something went wrong", error:err.message})
    }
}
const getUserById = async(req,res) => {
    try{
        const user = await roleSchema.findById(req.params.id).select("-password")
        if(!user){
            return res.status(404).json({message: "User is not found"})
        }
        res.status(200).json({message: "User retrieved successfully", user})
    }catch(err){
        res.status(400).json({msg:"Something went wrong", error:err.message})
    }       
}
const updateUser = async(req,res) => {
    try{
        const {name,email,track} = req.body 
        const user = await roleSchema.findByIdAndUpdate(req.params.id, {
            name,
            email,  
            track
        }, {new: true}).select("-password")
        if(!user){
            return res.status(404).json({message: "User is not found"})
        }
        res.status(200).json({message: "User updated successfully", user})
    }catch(err){
        res.status(400).json({msg:"Something went wrong", error:err.message})
    }
}
const deleteUser = async(req,res) =>{
    try{
        const user = await roleSchema.findByIdAndDelete(req.params.id)
        if(!user){
            return res.status(404).json({message: "User is not found"})
        }
        res.status(200).json({message: "User deleted successfully"})
    }catch(err){
        res.status(400).json({msg:"Something went wrong", error:err.message})
    }
}
module.exports = {signUp, logIn, allUsers, getUserById, updateUser, deleteUser}