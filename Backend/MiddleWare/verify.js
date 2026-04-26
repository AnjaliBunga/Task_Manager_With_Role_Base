require("dotenv").config()
const jwt = require("jsonwebtoken")

const verifyToken = async(req,res,next) => {
    try{
        const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({message: "Unauthorized: Invalid token"})
        }
        const token = authHeader.split(" ")[1]
        if(!token){
            return res.status(401).json({message: "Unauthorized: No token provided"})
        }
        const decoded = await jwt.verify(token, process.env.JWTSECRETKEY)
        req.user = decoded
        next()
    }catch(err){
        return res.status(500).json({message: "Internal server error"})
    }
    
}

module.exports = verifyToken