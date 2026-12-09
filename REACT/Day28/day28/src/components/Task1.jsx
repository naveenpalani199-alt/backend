import { useState } from "react";

const storageKey = "students";

function readStudents() {
  try {
    const data = window.localStorage.getItem(storageKey);
    const students = data === null ? [] : JSON.parse(data);
    return Array.isArray(students) && students.every((student) =>
      student && typeof student.name === "string" &&
      typeof student.email === "string" && typeof student.course === "string" &&
      ["string", "number"].includes(typeof student.age) &&
      ["string", "number"].includes(typeof student.id)
    ) ? students : null;
  } catch {
    return null;
  }
}

const Task1 = () => {
  const [savedStudents] = useState(readStudents);
  const [students, setStudents] = useState(() => savedStudents ?? []);
  const [storageUnavailable, setStorageUnavailable] = useState(savedStudents === null);
  const [validationError, setValidationError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");


  const saveStudents = (nextStudents) => {
    setStudents(nextStudents);
    if (savedStudents === null) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextStudents));
      setStorageUnavailable(false);
    } catch {
      setStorageUnavailable(true);
    }
  };


  const clearInputs = () => {
    setValidationError("");
    setName("");
    setEmail("");
    setAge("");
    setCourse("");
    setEditId(null);
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !age ||
      !course.trim()
    ) {
      setValidationError("Please fill all fields");
      return;
    }

    if (!e.currentTarget.form.reportValidity()) return;

    if (editId !== null) {
      saveStudents(
        students.map((e) =>
          e.id === editId
            ? { ...e, name, email, age, course }
            : e
        )
      );
    } else {
      const newStudent = {
        id: Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),
        name,
        email,
        age,
        course
      };

      saveStudents([...students, newStudent]);
    }

    clearInputs();
  };


  const handleEdit = (student) => {
    setValidationError("");
    setName(student.name);
    setEmail(student.email);
    setAge(student.age);
    setCourse(student.course);
    setEditId(student.id);
  };


  const handleDelete = (id) => {
    saveStudents(students.filter((e) => e.id !== id));

    if (editId === id) {
      clearInputs();
    }
  };


  const filteredStudents = students.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Student Management System</h1>

      {storageUnavailable && (
        <p role="status">Local storage is unavailable. Changes last until this page is closed or refreshed.</p>
      )}

      <form>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Age"
          min="1"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <br /><br />

        <button type="submit" onClick={handleSubmit}>
          {editId !== null ? "Update Student" : "Add Student"}
        </button>

        {editId !== null && (
          <button type="button" onClick={clearInputs}>
            Cancel
          </button>
        )}
        {validationError && <p role="alert">{validationError}</p>}
      </form>

      <hr />

      <input
        type="text"
        placeholder="Search Student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Total Students: {students.length}</h3>

      {filteredStudents.length === 0 ? (
        <h3>No students found</h3>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((e, index) => (
              <tr key={e.id}>
                <td>{index + 1}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.age}</td>
                <td>{e.course}</td>

                <td>
                  <button onClick={() => handleEdit(e)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(e.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Task1;
