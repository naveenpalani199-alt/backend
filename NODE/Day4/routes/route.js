import express from 'express'

const router = express.Router()

let students = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Priya" }
];

router.get("/", (req, res) => {
    res.json(students);
});

router.post("/", (req, res) => {
    students.push(req.body);
    res.json(students);
});
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(e => e.id === id);

    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
});

// DELETE
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(e => e.id === id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    students = students.filter(e => e.id !== id);

    res.json(students);
});

export default router;
