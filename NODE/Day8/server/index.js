import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Student from './models/Student.js'
import Product from './models/Product.js'
import Employee from './models/Employee.js'

dotenv.config()

const app = express()




const PORT = process.env.PORT || 3000

app.use(express.json())

app.post("/students", async (req, res) => {
    const student = await Student.create(req.body);

    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});

app.post("/products", async (req, res) => {
    const product = await Product.create(req.body)

    res.status(201).json({
        message: "Product added successfully",
        product: product
    })
})

app.post("/employees", async (req, res) => {
    const employee = await Employee.create(req.body)

    res.status(201).json({
        message: "Employee added successfully",
        employee: employee
    })
})

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.log(err);
    });