import { useRef, useState } from "react";

const Task1= () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);

  const [students, setStudents] = useState([]);

  const handleAdd = () => {
    const student = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value
    };

    setStudents((p) => [...p, student]);

    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";

    nameRef.current.focus();
  };

  return (
    <div>
      <h1>Student Form</h1>

      <input
        type="text"
        placeholder="Enter Name"
        ref={nameRef}
      />

      <input
        type="email"
        placeholder="Enter Email"
        ref={emailRef}
      />

      <input
        type="number"
        placeholder="Enter Age"
        ref={ageRef}
      />

      <button onClick={handleAdd}>Add</button>

      <h2>Student Details</h2>

      {students.map((e,i) => (
        <div key={i}>
          <p>Name: {e.name}</p>
          <p>Email: {e.email}</p>
          <p>Age: {e.age}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default Task1;