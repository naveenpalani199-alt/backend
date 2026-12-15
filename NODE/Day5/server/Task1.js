import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000

app.use(express.json())

let students = [
    { id: 1, name: "Arun", course: "React" },
    { id: 2, name: "Priya", course: "MERN" },
    { id: 3, name: "Karthik", course: "Node.js" }
]

app.get("/students",(req,res)=>{

    res.json(students)

})

app.get("/students/:id",(req,res)=>{
    const id = Number(req.params.id)
    const student = students.find(e => e.id === id)
    res.json(student)

})

app.listen(PORT,()=>{
      console.log(`server is running on ${PORT}`);

})
