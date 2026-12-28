const StudentList = ({ students, handleEdit, handleDelete }) => {
    return (
        <div>
            <h2>Student List</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Course</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student, index) => (
                        <tr key={student._id}>
                            <td>{index + 1}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.age}</td>
                            <td>{student.course}</td>

                            <td>
                                <button onClick={() => handleEdit(student)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(student._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Total Students: {students.length}</h3>
        </div>
    );
};

export default StudentList;