const express = require("express")
const router = express.Router()
const {createTask, getTasks, getAllTasks, updateTask, updateTaskStatus, deleteTask} = require("../controllers/taskControllers")
const authRoles = require("../MiddleWare/authRoles")
const verify = require("../MiddleWare/verify")

router.route("/").post(verify, authRoles("admin"), createTask).get(verify, authRoles("user","admin"), getTasks)
router.route("/all").get(verify, authRoles("admin"), getAllTasks)
router.route("/:id").put(verify, authRoles("admin"), updateTask).patch(verify, authRoles("user"), updateTaskStatus).delete(verify, authRoles("admin"), deleteTask)

module.exports = router