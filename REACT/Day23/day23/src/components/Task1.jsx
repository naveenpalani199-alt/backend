import { useState, useMemo } from "react";

const employees = [
  { id: 1, name: "Arun", department: "IT", salary: 30000 },
  { id: 2, name: "Priya", department: "HR", salary: 25000 },
  { id: 3, name: "Kumar", department: "IT", salary: 45000 },
  { id: 4, name: "Divya", department: "Sales", salary: 28000 },
  { id: 5, name: "Sanjay", department: "Finance", salary: 40000 },
  { id: 6, name: "Karthik", department: "IT", salary: 50000 },
  { id: 7, name: "Anitha", department: "HR", salary: 35000 },
  { id: 8, name: "Vijay", department: "Sales", salary: 32000 },
  { id: 9, name: "Meena", department: "Finance", salary: 42000 },
  { id: 10, name: "Rahul", department: "IT", salary: 38000 }
];

const Task1 = () => {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState("");
  const [theme, setTheme] = useState(false);

  const filteredEmployees = useMemo(() => {
    console.log("Filtering Employees");

    const result = employees.filter((employee) => {
      const matchSearch = employee.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchDepartment =
        department === "All" ||
        employee.department === department;

      return matchSearch && matchDepartment;
    });

    if (sort === "low") {
      result.sort((a, b) => a.salary - b.salary);
    }

    if (sort === "high") {
      result.sort((a, b) => b.salary - a.salary);
    }

    return result;
  }, [search, department, sort]);

  const totalSalary = useMemo(() => {
    console.log("Calculating Total Salary");

    return filteredEmployees.reduce(
      (total, employee) => total + employee.salary,
      0
    );
  }, [filteredEmployees]);

  return (
    <div
      style={{
        backgroundColor: theme ? "black" : "white",
        color: theme ? "white" : "black",
        minHeight: "100vh",
        padding: "20px"
      }}
    >
      <h1>Employee Management</h1>

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="All">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Sales">Sales</option>
        <option value="Finance">Finance</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort by Salary</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <button onClick={() => setTheme((prev) => !prev)}>
        {theme ? "Light Mode" : "Dark Mode"}
      </button>

      <h2>Total Employees: {filteredEmployees.length}</h2>

      <h2>Total Salary: Rs. {totalSalary}</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td>{employee.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Task1;