const mongoose = require("mongoose")
require("dotenv").config()

const url = process.env.MONGODBURL

const connectDB = async(req,res) => {
    try{
        const connect = mongoose.connect(url)
        if(!connect){
            // return res.status(400).json({message: "Connection failed"})
            console.log("Connection failed")
        }
        console.log("Database is connecting...")
        console.log("database is connected from the source of",mongoose.connection.name)
        res.status(200).json({message: "Database is connected successfully"})
    }catch(err){
        // return res.status(400).json({msg:"Something went wrong", error:err.message})
        console.log("Something went wrong", err.message)
    }
    
}

module.exports = connectDB