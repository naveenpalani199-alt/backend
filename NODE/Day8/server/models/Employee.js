import mongoose from 'mongoose'

const employeeSchema = new mongoose.Schema({
    name: String,
    department: String,
    salary: Number,
    skills: [String],
    employmentStatus: String
})

const Employee = mongoose.model("Employee", employeeSchema)

export default Employee