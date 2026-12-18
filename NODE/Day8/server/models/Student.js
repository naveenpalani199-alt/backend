import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    course: String,
    skills: [String],
    admissionDate: Date
});

const Student = mongoose.model("Student", studentSchema);

export default Student;