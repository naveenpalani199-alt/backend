import { useState, useEffect, useRef } from "react";

const Task1 = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);
  const courseRef = useRef(null);

  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = JSON.parse(localStorage.getItem("students"));
      return Array.isArray(savedStudents) ? savedStudents : [];
    } catch {
      return [];
    }
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("students", JSON.stringify(students));
    } catch {
      // Sandboxed previews keep student records in React state.
    }
  }, [students]);

  const clearInputs = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";
    courseRef.current.value = "";

    nameRef.current.focus();
  };

  const handleAdd = () => {
    const student = {
      id: Date.now(),
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value,
      course: courseRef.current.value
    };

    if (!student.name || !student.email ||
        !student.age || !student.course) {
      alert("Please fill all fields");
      return;
    }

    setStudents((p) => [...p, student]);

    clearInputs();
  };

  const handleEdit = (student) => {
    nameRef.current.value = student.name;
    emailRef.current.value = student.email;
    ageRef.current.value = student.age;
    courseRef.current.value = student.course;

    setEditId(student.id);

    nameRef.current.focus();
  };

  const handleUpdate = () => {
    const updatedStudent = {
      id: editId,
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value,
      course: courseRef.current.value
    };

    if (!updatedStudent.name || !updatedStudent.email ||
        !updatedStudent.age || !updatedStudent.course) {
      alert("Please fill all fields");
      return;
    }

    setStudents((p) =>
      p.map((student) =>
        student.id === editId ? updatedStudent : student
      )
    );

    setEditId(null);
    clearInputs();
  };

  const handleDelete = (id) => {
    setStudents((p) =>
      p.filter((student) => student.id !== id)
    );

    if (editId === id) {
      setEditId(null);
      clearInputs();
    }
  };

  return (
    <div>
      <h1>Student Management System</h1>

      <input type="text" placeholder="Enter the Name" ref={nameRef} />

      <input type="email" placeholder="Enter the Email" ref={emailRef} />

      <input type="number" placeholder="Enter the Age" ref={ageRef} />

      <input type="text" placeholder="Enter theCourse" ref={courseRef} />

      {editId === null ? (
        <button onClick={handleAdd}>Add</button>
      ) : (
        <button onClick={handleUpdate}>Update</button>
      )}

      <h2>Total Students: {students.length}</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>{index + 1}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>

              <td>
                <button onClick={() => handleEdit(student)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Task1;
