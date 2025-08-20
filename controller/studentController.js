
const db = require("../config/db")
const getStudentData = async(req,res)=>{
try {
    const data = await db.query("SELECT * FROM students")
  console.log(data)
    if(data.rows ==0){
        res.status(404).json({
            message:"no data found"
        })
    }

    res.status(200).json(
       {
        message:"All records",
        data:data.rows
       }
    )
    
} catch (error) {
    console.log(error)
    res.status(500).json({success: false,message:"internal server error"})
}
}



const addStudent = async(req,res)=>{
    try {

        const {name,class_name,roll_no,medium} = req.body

        if(!name || !class_name || !roll_no || !medium){
            res.status(404).json({
                success : false,
                message:"All fields are required"
            })
        }
        const data = await db.query(`INSERT INTO students(name,class_name,roll_no,medium) VALUES ($1,$2,$3,$4)RETURNING *`,[name,class_name,roll_no,medium]);
        if(!data.rows){
            res.status(404).json({
                success: false,
                message : "data not able to insert"
            })
        }
console.log(data.rows[0])
        res.status(201).json({
            success:true,
            message: "data added successfully",
            data: data.rows[0]
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message:"Internal server Error"
    })
    }
}

const updateStudent = async(req,res)=>{
    
try {
    const {name,class_name,roll_no,medium} = req.body
    const studentId = req.params.id
    if(!studentId){
        res.status(404).json({
            success:false,
            message:"id not recieved"
        })
    }

    const data = await db.query(`UPDATE students SET name=$1,class_name=$2,roll_no=$3,medium=$4 WHERE id =$5 RETURNING*`,[name,class_name,roll_no,medium,studentId])
     if (data.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

      res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student: data.rows[0]
    });
} catch (error) {
    console.log(error)
    res.status(500).json({
        success:false,
        message: "Internal server errow"
    })
}
}

const deleteStudent  = async(req,res)=>{
    try {
       
        const studentId = req.params.id
        if(!studentId){
            res.status(404).json({
                success:false,
                message: "Id not recieved"
            })
        }

        const data = await db.query(`DELETE from students WHERE id=$1 RETURNING *`,[studentId])
        res.status(200).json({
            success:true,
            message:"data deleted from db"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success : false,
            message : "internal server error"
        })
    }
}



module.exports={getStudentData,addStudent,updateStudent,deleteStudent}