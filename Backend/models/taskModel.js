const mongoose = require("mongoose")

const taskSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    status:{
        type:String,
        default:"pending",
        enum:["pending","in_progress","completed"]
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    },
    assignedTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"role",
        required:true
    }
}, {timestamps: true})

module.exports = mongoose.model("task",taskSchema)