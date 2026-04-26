const express = require("express")
const router = express.Router()
const verifyToken = require("../middleware/verify")
const authroles = require("../middleware/authroles")
const {signUp,logIn,allUsers,getUserById,updateUser,deleteUser} = require("../controllers/roleControllers")

router.route("/signup").post(signUp)
router.route("/login").post(logIn)
router.route("/allusers").get(verifyToken,authroles("admin"), allUsers)
router.route("/user/:id").get(verifyToken,authroles("admin"), getUserById)
router.route("/user/:id").put(verifyToken,authroles("admin"), updateUser)
router.route("/user/:id").delete(verifyToken,authroles("admin"), deleteUser)
module.exports = router
