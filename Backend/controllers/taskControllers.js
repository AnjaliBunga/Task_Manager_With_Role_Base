const taskSchema = require("../models/taskModel")
const TASK_STATUSES = ["pending", "in_progress", "completed"]
const TASK_PRIORITIES = ["low", "medium", "high"]

const getAllowedNextStatuses = (currentStatus) => {
    if (currentStatus === "pending") {
        return ["in_progress", "completed"]
    }
    if (currentStatus === "in_progress") {
        return ["completed"]
    }
    return []
}

const createTask = async (req,res) => {
    try{
        const {title, description, assignedTo, priority} = req.body
        if(!title || !description || !assignedTo){
            return res.status(400).json({message: "Please provide all the required fields"})
        }
        if (priority && !TASK_PRIORITIES.includes(priority)) {
            return res.status(400).json({message: "Invalid priority value"})
        }
        const task = await taskSchema.create({
            title,
            description,
            assignedTo,
            priority
        })
        if(!task){
            return res.status(400).json({message: "Task is not created"})
        }
        res.status(200).json({message: "Task is created successfully", task})
    } catch (error) {
        res.status(500).json({message: "Internal server error", err: error.message})
    }
   
}

const getTasks = async (req,res) => {
    try{
        const tasks = await taskSchema.find({assignedTo: req.user.id})
        res.status(200).json({message: "Tasks retrieved successfully", tasks})
    }catch(err){
        res.status(500).json({message: "Internal server error",err:err.message})
    }
}

const getAllTasks = async (req,res) => {
    try{
        const tasks = await taskSchema.find()
        res.status(200).json({message: "Tasks retrieved successfully", tasks})
    }catch(err){
        res.status(500).json({message: "Internal server error",err:err.message})
    }   
}

const updateTask = async (req,res) => {
    try{
        const {title, description, status, assignedTo, priority} = req.body
        if (status && !TASK_STATUSES.includes(status)) {
            return res.status(400).json({message: "Invalid status value"})
        }
        if (priority && !TASK_PRIORITIES.includes(priority)) {
            return res.status(400).json({message: "Invalid priority value"})
        }

        const payload = {}
        if (title !== undefined) payload.title = title
        if (description !== undefined) payload.description = description
        if (status !== undefined) payload.status = status
        if (assignedTo !== undefined) payload.assignedTo = assignedTo
        if (priority !== undefined) payload.priority = priority

        const task = await taskSchema.findByIdAndUpdate(req.params.id, payload, {new: true})
        if(!task){
            return res.status(404).json({message: "Task not found"})
        }
        res.status(200).json({message: "Task updated successfully", task})
    }catch(err){
        res.status(500).json({message: "Internal server error",err:err.message})
    }
}

const updateTaskStatus = async (req,res) => {
    try{
        const {status} = req.body
        if (!TASK_STATUSES.includes(status)) {
            return res.status(400).json({message: "Invalid status value"})
        }

        const existingTask = await taskSchema.findById(req.params.id)
        if (!existingTask) {
            return res.status(404).json({message: "Task not found"})
        }

        if (String(existingTask.assignedTo) !== req.user.id) {
            return res.status(403).json({message: "You can only update your assigned tasks"})
        }

        const allowedStatuses = getAllowedNextStatuses(existingTask.status)
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({message: "Invalid status transition"})
        }

        const task = await taskSchema.findByIdAndUpdate(req.params.id, {status}, {new: true})
        if(!task){
            return res.status(404).json({message: "Task not found"})
        }
        res.status(200).json({message: "Task status updated successfully", task})
    }catch(err){
        res.status(500).json({message: "Internal server error",err:err.message})
    }
}

const deleteTask = async (req,res) => {
    try{
        const task = await taskSchema.findByIdAndDelete(req.params.id)
        if(!task){
            return res.status(404).json({message: "Task not found"})
        }   
        res.status(200).json({message: "Task deleted successfully"})
    }catch(err){
        res.status(500).json({message: "Internal server error",err:err.message})
    }   
}

module.exports = {createTask, getTasks, getAllTasks, updateTask, updateTaskStatus, deleteTask}