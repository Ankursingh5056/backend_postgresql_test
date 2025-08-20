const express = require("express")
require("dotenv").config()
const cors = require("cors")
const app = express()
const router = require("./routes/studentRouter")
const connectionDb = require("./config/db")


app.use(express.json());
app.use(cors({
    origin:process.env.FRONTEND_URI,
    methods :['GET','POST','DELETE','UPDATE'],
    allowedHeaders :["Content-Type","Authorization"]
}))
PORT = process.env.PORT || 5000 


app.get("/",(req,res)=>{
    res.send("api working")
})

app.use("/api/students" ,router)

app.listen(PORT, async () => {
  
        console.log(`🚀 Server started on port ${PORT}`);
   
});