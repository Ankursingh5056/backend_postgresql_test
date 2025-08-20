const express = require("express");
const { getStudentData, addStudent, updateStudent, deleteStudent } = require("../controller/studentController");

let router = express.Router()
router.get("/list", getStudentData)
router.post("/add",addStudent)
router.put("/update/:id",updateStudent)
router.delete("/delete/:id",deleteStudent)


module.exports = router;