import studentModel from "../models/studentModel.js";

// CREATE
export const addStudent = async (req, res) => {
    const student = await studentModel.create(req.body);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
};

// READ
export const getStudents = async (req, res) => {
    const students = await studentModel.find();

    res.json(students);
};

// UPDATE
export const updateStudent = async (req, res) => {
    const student = await studentModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json({
        message: "Student updated successfully",
        student
    });
};

// DELETE
export const deleteStudent = async (req, res) => {
    const student = await studentModel.findByIdAndDelete(
        req.params.id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json({
        message: "Student deleted successfully"
    });
};