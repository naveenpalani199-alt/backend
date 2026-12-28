import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const API = "http://localhost:5000/students";

const App = () => {

    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        name: "",
        email: "",
        age: "",
        course: ""
    });

    const [editId, setEditId] = useState(null);

    // READ
    const getStudents = async () => {
        const res = await fetch(`${API}/read`);
        const data = await res.json();

        setStudents(data);
    };

    useEffect(() => {
        getStudents();
    }, []);

    // CREATE AND UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        const url = editId
            ? `${API}/update/${editId}`
            : `${API}/add`;

        const method = editId ? "PUT" : "POST";

        const res = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        });

        if (!res.ok) {
            alert("Failed to save student");
            return;
        }

        setForm({
            name: "",
            email: "",
            age: "",
            course: ""
        });

        setEditId(null);

        getStudents();
    };

    // EDIT
    const handleEdit = (student) => {
        setForm({
            name: student.name,
            email: student.email,
            age: student.age,
            course: student.course
        });

        setEditId(student._id);
    };

    // DELETE
    const handleDelete = async (id) => {

        if (!confirm("Are you sure you want to delete?")) {
            return;
        }

        const res = await fetch(`${API}/delete/${id}`, {
            method: "DELETE"
        });

        if (!res.ok) {
            alert("Failed to delete student");
            return;
        }

        if (editId === id) {
            setEditId(null);
            setForm({
                name: "",
                email: "",
                age: "",
                course: ""
            });
        }

        getStudents();
    };

    return (
        <div>
            <h1>Student Management System</h1>

            <StudentForm
                form={form}
                setForm={setForm}
                handleSubmit={handleSubmit}
                editId={editId}
            />

            <StudentList
                students={students}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
            />
        </div>
    );
};

export default App;