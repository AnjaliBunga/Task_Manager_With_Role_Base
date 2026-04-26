const express = require("express")
const cors = require("cors")
const connectDB = require("./config/connectDB")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

app.use("/api/role", require("./routes/roleRoutes"))
app.use("/api/task", require("./routes/taskRoutes"))

const port = process.env.PORT || 5000
app.listen(port, "0.0.0.0", () =>{
    console.log(`Server is running on the port ${port}`)
})
