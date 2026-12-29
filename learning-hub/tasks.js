(function () {
  "use strict";

  const app = document.getElementById("app");
  const taskFilesDay1 = ["Task1.html", "Task2.html", "Task3.html", "Task4.html", "Task5.html", "Task6.html", "Task7.html", "Task8.html", "Task9.html", "Task10.html"];

  function nodeTask(day, filename, label, supportFiles, commands, samples) {
    const folder = "NODE/" + day + (["Day4", "Day13"].includes(day) ? "" : "/server");
    const directory = "../" + folder + "/";
    return {
      id: filename,
      filename,
      label,
      kind: "node-task",
      path: directory + filename,
      additionalSources: supportFiles.map((name) => ({ filename: name, path: directory + name })),
      commands: "cd " + folder + "\n" + commands,
      samples
    };
  }

  const expressCommands = 'npm ci\nif (-not (Test-Path .env)) { Copy-Item .env.example .env }\nnpm run dev';
  // Recorded in one isolated CRUD run. Preserve the response field order.
  const addRequest = { name: "Sample Student", email: "student@example.com", age: 20, course: "Node.js", skills: ["Express"] };
  const studentId = "6b2a9f44e4fd134a4cfe0e8a";
  const metadata = { admissionDate: "2026-12-22T16:03:16.018Z", __v: 0 };
  const readStudent = { _id: studentId, ...addRequest, ...metadata };

  function studentTask(id, label, method, route, data, status, response) {
    const task = nodeTask("Day9", "controller/studentController.js", label,
      ["routes/studentRoutes.js", "models/student.js", "config/db.js", "index.js", "package.json"],
      'npm ci\n$env:PORT = "5000"\n$env:MONGODB_URI = "mongodb://127.0.0.1:27017/day9_practice"\nnpm start',
      [{ request: true, method, route, data, status, body: JSON.stringify(response, null, 2) }]);
    return { ...task, id };
  }

  const students = [{ id: 1, name: "Arun" }, { id: 2, name: "Priya" }];
  const newStudent = { id: 3, name: "Ravi" };
  const products = [
    { id: 1, name: "Samsung", category: "mobile" },
    { id: 2, name: "Dell", category: "laptop" },
    { id: 3, name: "Apple", category: "mobile" }
  ];
  const newProduct = { id: 4, name: "Lenovo", category: "laptop" };

  const day5Commands = 'npm ci\n$env:PORT = "5000"\nnpm run ';
  const day5Students = [
    { id: 1, name: "Arun", course: "React" },
    { id: 2, name: "Priya", course: "MERN" },
    { id: 3, name: "Karthik", course: "Node.js" }
  ];
  const postedStudent = { name: "Ravi", age: 21, course: "Node.js" };

  function mongoTask(number, model, data) {
    const key = model.toLowerCase();
    const response = {
      message: model + " added successfully",
      [key]: { ...data, _id: "67501a2bc4d5e6f78901234" + number, __v: 0 }
    };
    return nodeTask("Day8", "models/" + model + ".js",
      "Task " + number + " — " + model + " Management System",
      ["index.js", "package.json"],
      'npm ci\n$env:PORT = "5000"\n$env:MONGODB_URI = "mongodb://127.0.0.1:27017/day8_practice"\nnpm start',
      [apiSample("POST", "/" + key + "s", response, data, 201)]);
  }

  function apiSample(method, route, response, data, status = 200) {
    const request = "Invoke-RestMethod -Method " + method + " -Uri 'http://127.0.0.1:5000" + route + "'";
    return {
      method, route, status, data,
      request: data ? request + " -ContentType 'application/json' -Body '" + JSON.stringify(data) + "'" : request,
      body: JSON.stringify(response, null, 2)
    };
  }
  const taskFilesDay3 = ["Task1.html", "Task2.html", "Task3.html", "Task4.html", "Task5.html", "Task6.html", "Task7.html", "Task8.html", "Task9.html", "Task10.html", "Task11.html", "Task12.html", "Task13.html", "Task14.html", "Task15.html"];
  const taskFilesDay5 = ["Task1.html", "Task2.html", "Task3.html", "Task4.html", "Task5.html", "Task6.html", "Task7.html", "Task8.html", "Task9.html", "Task10.html"];
  const taskFilesDay7 = ["Task1.html", "Task2.html", "Task3.html", "Task4.html", "Task5.html", "Task6.html"];

  // This registry reflects the task files actually present in JS/. Update it when new files are added.
  const day12Root = "../NODE/Day12/";
  const day12Files = [
    "client/client/src/App.jsx", "client/client/src/components/StudentForm.jsx",
    "client/client/src/components/StudentList.jsx", "client/client/src/main.jsx",
    "client/client/src/index.css", "client/client/src/App.css", "client/client/package.json",
    "server/index.js", "server/config/db.js", "server/models/studentModel.js",
    "server/controllers/studentController.js", "server/routes/studentRoutes.js", "server/package.json"
  ];
  const day12Input = { name: "Demo Student", email: "demo@example.com", age: 20, course: "React" };
  const day12Id = "6b3273a836d1c53758b18885";
  const day12Record = { _id: day12Id, ...day12Input, __v: 0 };
  // A fresh key for the current PowerShell session keeps practice tokens local.
  const jwtSetup = 'npm ci\n$env:JWT_SECRET = node -p "require(\'node:crypto\').randomBytes(32).toString(\'hex\')"\n';
  const jwtHeader = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9";
  const jwtPayload = "eyJ1c2VySWQiOjEwMSwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzk4NTUzMzM3LCJleHAiOjE3OTg1NTY5Mzd9";
  const technologies = [
    {
      id: "javascript",
      name: "JavaScript",
      symbol: "JS",
      description: "Core language practice, one task at a time.",
      days: [
        { id: "Day1", label: "Day 1", tasks: taskFilesDay1 },
        { id: "Day3", label: "Day 3", tasks: taskFilesDay3 },
        { id: "Day5", label: "Day 5", tasks: taskFilesDay5 },
        { id: "Day7", label: "Day 7", tasks: taskFilesDay7 }
      ]
    },
    {
      id: "react",
      name: "React",
      symbol: "R",
      description: "Component-based user interface practice.",
      days: [
        {
          id: "Day1",
          label: "Day 1",
          tasks: [
            { id: "Day1.txt", label: "Day 1 notes", filename: "Day1.txt", path: "../REACT/Day1/Day1.txt", kind: "text" }
          ]
        },
        {
          id: "Day2",
          label: "Day 2",
          tasks: [
            { id: "Day2.png", label: "Day 2 screenshot", filename: "Day2.png", path: "../REACT/Day2/Day2.png", kind: "image" }
          ]
        },
        {
          id: "Day4",
          label: "Day 4",
          tasks: [
            {
              id: "React Router Practice",
              label: "React Router Practice",
              filename: "Existing Vite React project",
              path: "../REACT/Day4/day4/",
              kind: "react-project",
              previewUrl: "https://naveenpalani199-alt.github.io/backend/REACT/Day4/day4-site/",
              startCommand: "Set-Location 'D:\\Backend\\REACT\\Day4\\day4'; npm run dev -- --host 127.0.0.1 --port 5173 --strictPort"
            }
          ]
        },
        {
          id: "Day6",
          label: "Day 6",
          tasks: [
            { id: "StudentProfile.jsx", label: "Student Profile", filename: "StudentProfile.jsx", path: "../REACT/Day6/day6/src/components/StudentProfile.jsx", kind: "react-component", previewUrl: "https://naveenpalani199-alt.github.io/backend/REACT/Day6/day6-site/?component=StudentProfile" },
            { id: "Employee.jsx", label: "Employee Details", filename: "Employee.jsx", path: "../REACT/Day6/day6/src/components/Employee.jsx", kind: "react-component", previewUrl: "https://naveenpalani199-alt.github.io/backend/REACT/Day6/day6-site/?component=Employee" },
            { id: "Product.jsx", label: "Product Details", filename: "Product.jsx", path: "../REACT/Day6/day6/src/components/Product.jsx", kind: "react-component", previewUrl: "https://naveenpalani199-alt.github.io/backend/REACT/Day6/day6-site/?component=Product" },
            { id: "StudentList.jsx", label: "Student List", filename: "StudentList.jsx", path: "../REACT/Day6/day6/src/components/StudentList.jsx", kind: "react-component", previewUrl: "https://naveenpalani199-alt.github.io/backend/REACT/Day6/day6-site/?component=StudentList" },
            { id: "CourseDetails.jsx", label: "Course Details", filename: "CourseDetails.jsx", path: "../REACT/Day6/day6/src/components/CourseDetails.jsx", kind: "react-component", previewUrl: "https://naveenpalani199-alt.github.io/backend/REACT/Day6/day6-site/?component=CourseDetails" }
          ]
        },
        {
          id: "Day7",
          label: "Day 7",
          tasks: [
            { id: "ProductList.jsx", label: "Product List and Details", filename: "ProductList.jsx", path: "../REACT/Day7/day7project/src/components/ProductList.jsx", kind: "react-component", previewUrl: "../REACT/Day7/day7-site/preview.html?task=products#/", additionalSource: { filename: "ProductDetails.jsx", path: "../REACT/Day7/day7project/src/components/ProductDetails.jsx" } },
            { id: "Counter.jsx", label: "Counter", filename: "Counter.jsx", path: "../REACT/Day7/day7project/src/components/Counter.jsx", kind: "react-component", previewUrl: "../REACT/Day7/day7-site/preview.html?task=counter" },
            { id: "ChangeText.jsx", label: "Change Text", filename: "ChangeText.jsx", path: "../REACT/Day7/day7project/src/components/ChangeText.jsx", kind: "react-component", previewUrl: "../REACT/Day7/day7-site/preview.html?task=change-text" }
          ]
        },
        {
          id: "Day9",
          label: "Day 9",
          tasks: [
            { id: "Task1.jsx", label: "Programming Languages", filename: "Task1.jsx", path: "../REACT/Day9/day9/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Colors", filename: "Task2.jsx", path: "../REACT/Day9/day9/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=2" },
            { id: "Task3.jsx", label: "Fruits", filename: "Task3.jsx", path: "../REACT/Day9/day9/src/components/Task3.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=3" },
            { id: "Task4.jsx", label: "Delete City", filename: "Task4.jsx", path: "../REACT/Day9/day9/src/components/Task4.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=4" },
            { id: "Task5.jsx", label: "Add Object Property", filename: "Task5.jsx", path: "../REACT/Day9/day9/src/components/Task5.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=5" },
            { id: "Task6.jsx", label: "Update and Delete Object", filename: "Task6.jsx", path: "../REACT/Day9/day9/src/components/Task6.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=6" },
            { id: "Task7.jsx", label: "Mobile CRUD", filename: "Task7.jsx", path: "../REACT/Day9/day9/src/components/Task7.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=7" },
            { id: "Task8.jsx", label: "Boolean Toggle", filename: "Task8.jsx", path: "../REACT/Day9/day9/src/components/Task8.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=8" },
            { id: "Task9.jsx", label: "Nullish Operator", filename: "Task9.jsx", path: "../REACT/Day9/day9/src/components/Task9.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=9" },
            { id: "Task10.jsx", label: "Number Operations", filename: "Task10.jsx", path: "../REACT/Day9/day9/src/components/Task10.jsx", kind: "react-component", previewUrl: "../REACT/Day9/day9-site/preview.html?task=10" }
          ]
        },
        {
          id: "Day10",
          label: "Day 10",
          tasks: [
            { id: "Task1.jsx", label: "Employee Salary Filter", filename: "Task1.jsx", path: "../REACT/Day10/day10/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day10/day10-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Product Price Sum", filename: "Task2.jsx", path: "../REACT/Day10/day10/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day10/day10-site/preview.html?task=2" },
            { id: "Task3.jsx", label: "Student Records CRUD", filename: "Task3.jsx", path: "../REACT/Day10/day10/src/components/Task3.jsx", kind: "react-component", previewUrl: "../REACT/Day10/day10-site/preview.html?task=3" }
          ]
        },
        {
          id: "Day12",
          label: "Day 12",
          tasks: [
            { id: "Task1.jsx", label: "Form Validation", filename: "Task1.jsx", path: "../REACT/Day12/day12/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day12/day12-site/preview.html?task=1", allowForms: true },
            { id: "Task2.jsx", label: "Stable ID and Cancel Edit", filename: "Task2.jsx", path: "../REACT/Day12/day12/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day12/day12-site/preview.html?task=2", allowForms: true }
          ]
        },
        {
          id: "Day14",
          label: "Day 14",
          tasks: [
            { id: "Task1.jsx", label: "Product Limit Change", filename: "Task1.jsx", path: "../REACT/Day14/day14/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day14/day14-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Product Count", filename: "Task2.jsx", path: "../REACT/Day14/day14/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day14/day14-site/preview.html?task=2" },
            { id: "Task3.jsx", label: "useEffect Timer", filename: "Task3.jsx", path: "../REACT/Day14/day14/src/components/Task3.jsx", kind: "react-component", previewUrl: "../REACT/Day14/day14-site/preview.html?task=3" }
          ]
        },
        {
          id: "Day16",
          label: "Day 16",
          tasks: [
            { id: "Task1.jsx", label: "Fetch Products", filename: "Task1.jsx", path: "../REACT/Day16/day16/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day16/day16-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Search Products", filename: "Task2.jsx", path: "../REACT/Day16/day16/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day16/day16-site/preview.html?task=2" },
            { id: "Task3.jsx", label: "Sort Products by Price", filename: "Task3.jsx", path: "../REACT/Day16/day16/src/components/Task3.jsx", kind: "react-component", previewUrl: "../REACT/Day16/day16-site/preview.html?task=3" },
            { id: "Task4.jsx", label: "Category Filter", filename: "Task4.jsx", path: "../REACT/Day16/day16/src/components/Task4.jsx", kind: "react-component", previewUrl: "../REACT/Day16/day16-site/preview.html?task=4" },
            { id: "Task5.jsx", label: "Price Filter and Total Calculation", filename: "Task5.jsx", path: "../REACT/Day16/day16/src/components/Task5.jsx", kind: "react-component", previewUrl: "../REACT/Day16/day16-site/preview.html?task=5" }
          ]
        },
        {
          id: "Day18",
          label: "Day 18",
          tasks: [
            { id: "Task1.jsx", label: "Student Form", filename: "Task1.jsx", path: "../REACT/Day18/day18/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day18/day18-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Scroll to Content", filename: "Task2.jsx", path: "../REACT/Day18/day18/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day18/day18-site/preview.html?task=2" },
            { id: "Task3.jsx", label: "Timer", filename: "Task3.jsx", path: "../REACT/Day18/day18/src/components/Task3.jsx", kind: "react-component", previewUrl: "../REACT/Day18/day18-site/preview.html?task=3" }
          ]
        },
        {
          id: "Day20",
          label: "Day 20",
          tasks: [
            { id: "Task1.jsx", label: "Student Management System", filename: "Task1.jsx", path: "../REACT/Day20/day20/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day20/day20-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Product Search and Filter", filename: "Task2.jsx", path: "../REACT/Day20/day20/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day20/day20-site/preview.html?task=2" },
            { id: "Task3.jsx", label: "Stopwatch Application", filename: "Task3.jsx", path: "../REACT/Day20/day20/src/components/Task3.jsx", kind: "react-component", previewUrl: "../REACT/Day20/day20-site/preview.html?task=3" }
          ]
        },
        {
          id: "Day23",
          label: "Day 23",
          tasks: [
            { id: "Task1.jsx", label: "Employee Management", filename: "Task1.jsx", path: "../REACT/Day23/day23/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day23/day23-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Product Management using useMemo", filename: "Task2.jsx", path: "../REACT/Day23/day23/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day23/day23-site/preview.html?task=2" }
          ]
        },
        {
          id: "Day24",
          label: "Day 24",
          tasks: [
            { id: "Task1.jsx", label: "Product Management using useMemo", filename: "Task1.jsx", path: "../REACT/Day24/day24/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day24/day24-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "Counter Application using useCallback", filename: "Task2.jsx", path: "../REACT/Day24/day24/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day24/day24-site/preview.html?task=2" }
          ]
        },
        {
          id: "Day27",
          label: "Day 27",
          tasks: [
            { id: "Task1.jsx", label: "Product Search and Filter", filename: "Task1.jsx", path: "../REACT/Day27/day27/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day27/day27-site/preview.html?task=1" },
            {
              id: "Task3.jsx", label: "Lazy-Loaded Quiz", filename: "Task3.jsx",
              path: "../REACT/Day27/day27/src/components/Task3.jsx", kind: "react-component",
              previewUrl: "../REACT/Day27/day27-site/preview.html?task=3",
              additionalSources: [
                { filename: "Quiz.jsx", path: "../REACT/Day27/day27/src/components/Quiz.jsx" }
              ]
            },
            {
              id: "Task5.jsx", label: "Shopping Cart with Lazy Checkout", filename: "Task5.jsx",
              path: "../REACT/Day27/day27/src/components/Task5.jsx", kind: "react-component",
              previewUrl: "../REACT/Day27/day27-site/preview.html?task=5", allowForms: true,
              additionalSources: [
                { filename: "CartContext.js", path: "../REACT/Day27/day27/src/components/CartContext.js" },
                { filename: "CartProvider.jsx", path: "../REACT/Day27/day27/src/components/CartProvider.jsx" },
                { filename: "Navbar.jsx", path: "../REACT/Day27/day27/src/components/Navbar.jsx" },
                { filename: "Products.jsx", path: "../REACT/Day27/day27/src/components/Products.jsx" },
                { filename: "Cart.jsx", path: "../REACT/Day27/day27/src/components/Cart.jsx" },
                { filename: "Checkout.jsx", path: "../REACT/Day27/day27/src/components/Checkout.jsx" }
              ]
            }
          ]
        },
        {
          id: "Day28",
          label: "Day 28",
          tasks: [
            { id: "Task1.jsx", label: "CRUD Application Using Local Storage", filename: "Task1.jsx", path: "../REACT/Day28/day28/src/components/Task1.jsx", kind: "react-component", previewUrl: "../REACT/Day28/day28-site/preview.html?task=1" },
            { id: "Task2.jsx", label: "React Stopwatch Timer", filename: "Task2.jsx", path: "../REACT/Day28/day28/src/components/Task2.jsx", kind: "react-component", previewUrl: "../REACT/Day28/day28-site/preview.html?task=2" }
          ]
        }
      ]
    },
    {
      id: "nodejs",
      name: "Node.js",
      symbol: "N",
      description: "Runtime and server-side JavaScript practice.",
      days: [{
        id: "Day1",
        label: "Day 1",
        tasks: [
          { filename: "server.js", label: "HTTP Server Using node:http", route: "/", sampleOutput: "Hello, World!" },
          { filename: "greet.js", label: "Greeting Function Using Named Export and Import", route: "/greet", sampleOutput: "Hello, Node.js!" },
          { filename: "math.js", label: "Addition Function", route: "/add", sampleOutput: "Addition = 8" },
          { filename: "number.js", label: "Even or Odd Function", route: "/even-odd", sampleOutput: "8 is Even\n7 is Odd" },
          { filename: "calculator.js", label: "Multiple Named Exports Using Multiplication and Subtraction", route: "/calculator", sampleOutput: "Multiplication = 24, Subtraction = 5" }
        ].map(function (task) {
          const directory = "../NODE/Server/";
          const supportFiles = task.filename === "server.js" ? ["package.json"] : ["server.js", "package.json"];
          return {
            ...task,
            id: task.filename,
            kind: "node-task",
            path: directory + task.filename,
            additionalSources: supportFiles.map(function (filename) {
              return { filename, path: directory + filename };
            })
          };
        })
      }, {
        id: "Day2",
        label: "Day 2 — Built-in Modules",
        tasks: [
          nodeTask("Day2", "Task1.js", "Task 1 — Path · File Path Details", ["package.json"], "node Task1.js", [
            { label: "Terminal output (Windows path separators)", body: "documents\\reports\\students.csv\ndocuments\\reports\nstudents.csv\n.csv" }
          ]),
          nodeTask("Day2", "Task2.js", "Task 2 — FS · File System CRUD", ["package.json"], "node Task2.js", [
            { label: "Terminal output", body: "Name: Arun\nName: Arun\nCourse: MERN\nFile deleted successfully" }
          ]),
          nodeTask("Day2", "Task3.js", "Task 3 — OS · System Information", ["package.json"], "node Task3.js", [
            { label: "Fictional terminal output", body: "Platform: linux\nMachine Name: example-workstation\nHome Directory: /home/example\nTotal RAM: 16.00 GiB\nFree RAM: 8.25 GiB" }
          ])
        ]
      }, {
        id: "Day3",
        label: "Day 3 — Express.js",
        tasks: [
          nodeTask("Day3", "index.js", "Task 1 — Express Server Running", ["package.json"], expressCommands, [
            { route: "/", body: "Express Server Running" }
          ]),
          nodeTask("Day3", "fs.js", "Task 2 — FS, Path and OS Arrow Functions", ["path.js", "os.js", "index.js", "package.json"], expressCommands, [
            { route: "/file", body: JSON.stringify({ original: "Name: Arun", updated: "Name: Arun\nCourse: MERN", message: "File deleted successfully" }, null, 2) },
            { route: "/path", label: "Windows path separators", body: JSON.stringify({ fullPath: "documents\\reports\\students.csv", parentFolder: "documents\\reports", fileName: "students.csv", extension: ".csv" }, null, 2) },
            { route: "/os", label: "Fictional system information", body: JSON.stringify({ platform: "linux", machineName: "example-workstation", homeDirectory: "/home/example", totalRAM: "16.00 GiB", freeRAM: "8.25 GiB" }, null, 2) }
          ])
        ]
      }, {
        id: "Day4",
        label: "Day 4 — Express Routes",
        tasks: [
          nodeTask("Day4", "routes/route.js", "Task 1: Student Routes", ["index.js", "routes/productRoutes.js", "package.json"], expressCommands, [
            apiSample("GET", "/students", students),
            apiSample("POST", "/students", [...students, newStudent], newStudent),
            apiSample("GET", "/students/3", newStudent),
            apiSample("DELETE", "/students/3", students)
          ]),
          nodeTask("Day4", "routes/productRoutes.js", "Task 2: Product Routes", ["index.js", "routes/route.js", "package.json"], expressCommands, [
            apiSample("GET", "/products", products),
            apiSample("GET", "/products/2", products[1]),
            apiSample("GET", "/products?category=mobile", [products[0], products[2]]),
            apiSample("POST", "/products", [...products, newProduct], newProduct)
          ])
        ]
      }, {
        id: "Day5",
        label: "Day 5 — Student GET and POST APIs",
        tasks: [
          nodeTask("Day5", "Task1.js", "Task 1 — Student GET API", ["package.json"], day5Commands + "task1", [
            apiSample("GET", "/students", day5Students),
            apiSample("GET", "/students/2", day5Students[1])
          ]),
          nodeTask("Day5", "Task2.js", "Task 2 — Student POST API", ["package.json"], day5Commands + "task2", [
            apiSample("POST", "/students", { message: "Student received successfully", student: postedStudent }, postedStudent, 201)
          ])
        ]
      }, {
        id: "Day8",
        label: "Day 8 — MongoDB and Mongoose",
        tasks: [
          mongoTask(1, "Student", {
            name: "Priya", email: "priya@example.com", age: 21, course: "MERN",
            skills: ["JavaScript", "MongoDB"], admissionDate: "2026-06-01T00:00:00.000Z"
          }),
          mongoTask(2, "Product", {
            productName: "Keyboard", price: 1200, category: "Electronics", stock: 25, rating: 4.5
          }),
          mongoTask(3, "Employee", {
            name: "Arun", department: "Engineering", salary: 55000,
            skills: ["Node.js", "Express"], employmentStatus: "Full-time"
          })
        ]
      }, {
        id: "Day9",
        label: "Day 9 — Student CRUD with Express, MongoDB, Mongoose and MVC",
        tasks: [
          studentTask("add", "Add Student", "POST", "/add", addRequest, "201 Created", {
            message: "Student added successfully",
            student: { ...addRequest, _id: studentId, ...metadata }
          }),
          studentTask("read", "Read Students", "GET", "/read", null, "200 OK", [readStudent]),
          studentTask("update", "Update Student", "PUT", "/update/" + studentId, { age: 21 }, "200 OK", {
            message: "Student updated successfully",
            student: { ...readStudent, age: 21 }
          }),
          studentTask("delete", "Delete Student", "DELETE", "/delete/" + studentId, null, "200 OK", {
            message: "Student deleted successfully"
          })
        ]
      }, {
        id: "Day10",
        label: "Day 10 — Password hashing with bcrypt",
        tasks: [
          nodeTask("Day10", "index.js", "Task 1 — Project Setup and bcrypt Configuration",
            ["package.json"], "npm ci\nnode index.js", [
              {
                label: "Recorded terminal output · node index.js",
                body: "Salt Rounds: 10\nHashed Password: $2b$10$QowMX2zLxKxnDkUAl./wL.d1Q74ZJ1fqb5K5js7aZaw077R3bdm4a\nPassword Matched: true"
              }
            ]),
          nodeTask("Day10", "task2.js", "Task 2 — Initialize Project and Install bcrypt",
            ["package.json"], "npm ci\nnpm pkg get dependencies.bcrypt\nnode task2.js", [
              { label: "Recorded dependency · npm pkg get dependencies.bcrypt", body: "^6.0.0" },
              {
                label: "Recorded terminal output · node task2.js",
                body: "Node.js Project Initialized Successfully\nbcrypt Installed Successfully\nbcrypt hash function: function"
              }
            ])
        ]
      }, {
        id: "Day12",
        label: "Day 12 — MERN Stack Student CRUD Application",
        tasks: [{
          id: "App.jsx", filename: day12Files[0], kind: "node-task",
          label: "Student Management System — React, Express, MongoDB and MVC",
          path: day12Root + day12Files[0],
          additionalSources: day12Files.slice(1).map(filename => ({ filename, path: day12Root + filename })),
          previewUrl: day12Root + "preview/demo/index.html",
          samples: [
            ["POST /students/add", 201, { message: "Student added successfully",
              student: { ...day12Input, _id: day12Id, __v: 0 } }, day12Input],
            ["GET /students/read", 200, [day12Record]],
            ["PUT /students/update/:id", 200, { message: "Student updated successfully",
              student: { ...day12Record, age: 21 } }, { age: 21 }],
            ["DELETE /students/delete/:id", 200, { message: "Student deleted successfully" }],
            ["GET /students/read", 200, []]
          ]
        }]
      }, {
        id: "Day13",
        label: "Day 13 — JWT Authentication",
        tasks: [
          nodeTask("Day13", "Task1.js", "Identify the Three Parts of a JWT", ["package.json"],
            jwtSetup + "node Task1.js", [{
              label: "Static terminal example · Task1.js",
              body: [
                "JWT Token: " + jwtHeader + "." + jwtPayload + ".[signature omitted]",
                "Header: " + jwtHeader, "Payload: " + jwtPayload, "Signature: [omitted]",
                "Decoded Header: { alg: 'HS256', typ: 'JWT' }",
                "Decoded Payload: { userId: 101, role: 'admin', iat: 1798553337, exp: 1798556937 }"
              ].join("\n")
            }]),
          nodeTask("Day13", "Task2.js", "Token Verification Middleware",
            ["middleware/authenticate.js", "package.json"], jwtSetup + "node Task2.js", [
              { label: "Static terminal example · Task2.js",
                body: "JWT Token: [omitted]\nServer is running on http://localhost:5000" },
              { label: "Valid Bearer token · HTTP 200 OK", body: JSON.stringify({
                message: "Access granted",
                user: { userId: 101, role: "admin", iat: 1798553338, exp: 1798556938 }
              }, null, 2) },
              { label: "No Authorization header · HTTP 401",
                body: JSON.stringify({ message: "Authorization header is required" }) },
              { label: "Authorization: Bearer · HTTP 401",
                body: JSON.stringify({ message: "Token is required" }) },
              { label: "Authorization: Bearer invalid-demo · HTTP 401",
                body: JSON.stringify({ message: "Invalid or expired token" }) }
            ]),
          nodeTask("Day13", "Task3.js", "generateToken Utility Function",
            ["utils/generateToken.js", "package.json"], jwtSetup + "node Task3.js", [{
              label: "Static terminal example · Task3.js",
              body: "JWT Token: [omitted]\nDecoded Payload: { id: 1, name: 'user', iat: 1798553337, exp: 1798726137 }"
            }])
        ]
      }]
    },
    { id: "expressjs", name: "Express.js", symbol: "Ex", description: "Web framework exercises and API practice.", days: [] },
    { id: "mongodb", name: "MongoDB", symbol: "DB", description: "Database and data modeling practice.", days: [] }
  ];

  let renderVersion = 0;
  let activePreview = null;
  const taskTotal = technologies.reduce(function (sum, tech) {
    return sum + tech.days.reduce(function (daySum, day) { return daySum + day.tasks.length; }, 0);
  }, 0);

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function makeLink(label, href, className) {
    const link = element("a", className, label);
    link.href = href;
    return link;
  }

  function techPath(id) { return "#/technology/" + encodeURIComponent(id); }
  function dayPath(techId, dayId) { return techPath(techId) + "/day/" + encodeURIComponent(dayId); }
  function taskPath(techId, dayId, filename) { return dayPath(techId, dayId) + "/task/" + encodeURIComponent(filename); }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#\/?/, "");
    if (!raw) return { type: "home" };
    let parts;
    try { parts = raw.split("/").filter(Boolean).map(decodeURIComponent); }
    catch (error) { return { type: "invalid" }; }
    if (parts.length === 2 && parts[0] === "technology") return { type: "technology", techId: parts[1] };
    if (parts.length === 4 && parts[0] === "technology" && parts[2] === "day") {
      return { type: "day", techId: parts[1], dayId: parts[3] };
    }
    if (parts.length === 6 && parts[0] === "technology" && parts[2] === "day" && parts[4] === "task") {
      return { type: "task", techId: parts[1], dayId: parts[3], filename: parts[5] };
    }
    return { type: "invalid" };
  }

  function addBreadcrumbs(items) {
    const nav = element("nav", "breadcrumb");
    nav.setAttribute("aria-label", "Breadcrumb");
    items.forEach(function (item, index) {
      if (index) nav.appendChild(element("span", "breadcrumb-separator", "›"));
      if (item.href) nav.appendChild(makeLink(item.label, item.href, ""));
      else nav.appendChild(element("span", "breadcrumb-current", item.label));
    });
    return nav;
  }

  function addPageHeading(title, subtitle, backHref, backLabel) {
    const row = element("div", "page-heading");
    const copy = element("div", "");
    copy.appendChild(element("h1", "", title));
    if (subtitle) copy.appendChild(element("p", "", subtitle));
    row.appendChild(copy);
    if (backHref) row.appendChild(makeLink("← " + backLabel, backHref, "back-link"));
    return row;
  }

  function renderHome() {
    const hero = element("section", "hero");
    const heroCopy = element("div", "");
    heroCopy.appendChild(element("p", "eyebrow", "My backend space"));
    heroCopy.appendChild(element("h1", "", "To build backend skills"));
    heroCopy.appendChild(element("p", "hero-copy", "Choose a technology to explore the learning tasks currently available in your project."));
    hero.appendChild(heroCopy);
    const stat = element("div", "hero-stat");
    stat.appendChild(element("strong", "", String(taskTotal)));
    stat.appendChild(element("span", "", "available tasks"));
    hero.appendChild(stat);
    app.appendChild(hero);

    const sectionHeading = element("div", "section-heading");
    sectionHeading.appendChild(element("h2", "", "Choose a technology"));
    sectionHeading.appendChild(element("p", "section-caption", "Only existing tasks are shown."));
    app.appendChild(sectionHeading);

    const grid = element("div", "technology-grid");
    technologies.forEach(function (tech) {
      const total = tech.days.reduce(function (sum, day) { return sum + day.tasks.length; }, 0);
      const card = makeLink("", techPath(tech.id), "tech-card");
      const iconClass = "tech-icon" + (tech.id === "nodejs" ? " tech-icon--node" : tech.id === "expressjs" ? " tech-icon--express" : tech.id === "mongodb" ? " tech-icon--mongo" : "");
      card.appendChild(element("span", iconClass, tech.symbol));
      card.appendChild(element("h3", "", tech.name));
      card.appendChild(element("p", "", tech.description));
      card.appendChild(element("span", "card-count" + (total ? "" : " card-count--soon"), total ? total + " tasks available" : "Coming soon"));
      card.appendChild(element("span", "card-arrow", "↗"));
      grid.appendChild(card);
    });
    app.appendChild(grid);
  }

  function renderTechnology(tech) {
    app.appendChild(addBreadcrumbs([{ label: "Technologies", href: "#/" }, { label: tech.name }]));
    app.appendChild(addPageHeading(tech.name, "Select an available learning day.", "#/", "All technologies"));
    if (!tech.days.length) {
      const empty = element("section", "empty-state");
      empty.appendChild(element("strong", "", "Coming soon"));
      empty.appendChild(element("p", "", "There are no " + tech.name + " task files in this project yet. This section will appear here when real tasks are added."));
      app.appendChild(empty);
      return;
    }
    const grid = element("div", "day-grid");
    tech.days.forEach(function (day) {
      const card = makeLink("", dayPath(tech.id, day.id), "day-card");
      card.appendChild(element("span", "day-index", day.id.replace("Day", "D")));
      card.appendChild(element("h3", "", day.label));
      card.appendChild(element("p", "", day.tasks.length + (day.tasks.length === 1 ? " task" : " tasks")));
      grid.appendChild(card);
    });
    app.appendChild(grid);
  }

  function taskLabel(filename) {
    const match = filename.match(/^Task(\d+)\.html$/i);
    return match ? "Task " + match[1] : filename;
  }

  function taskId(task) { return typeof task === "string" ? task : task.id; }
  function taskName(task) { return typeof task === "string" ? taskLabel(task) : task.label; }
  function taskFilename(task) { return typeof task === "string" ? task : task.filename; }

  function renderDay(tech, day) {
    app.appendChild(addBreadcrumbs([
      { label: "Technologies", href: "#/" },
      { label: tech.name, href: techPath(tech.id) },
      { label: day.label }
    ]));
    app.appendChild(addPageHeading(day.label, tech.name + " tasks found in this day folder.", techPath(tech.id), "All " + tech.name + " days"));
    const grid = element("div", "task-grid");
    day.tasks.forEach(function (task) {
      const card = makeLink("", taskPath(tech.id, day.id, taskId(task)), "task-card");
      const title = element("div", "");
      title.appendChild(element("strong", "", taskName(task)));
      title.appendChild(element("span", "", taskFilename(task)));
      card.appendChild(title);
      card.appendChild(element("span", "task-arrow", "→"));
      grid.appendChild(card);
    });
    app.appendChild(grid);
  }

  function handlePreviewMessage(event) {
    const preview = activePreview;
    if (!preview || event.source !== preview.frame.contentWindow) return;
    const data = event.data;
    if (!data || data.__backendLearningHub !== true || !Array.isArray(data.values)) return;
    if (preview.emptyMessage.parentNode) preview.emptyMessage.remove();
    const item = element("li", "console-entry" + (data.method === "warn" ? " console-entry--warn" : data.method === "error" ? " console-entry--error" : ""));
    item.textContent = data.values.join(" ");
    preview.list.appendChild(item);
    while (preview.list.children.length > 100) preview.list.removeChild(preview.list.firstChild);
    preview.list.scrollTop = preview.list.scrollHeight;
  }
  window.addEventListener("message", handlePreviewMessage);

  function addTaskHeading(tech, day, task) {
    app.appendChild(addBreadcrumbs([
      { label: "Technologies", href: "#/" },
      { label: tech.name, href: techPath(tech.id) },
      { label: day.label, href: dayPath(tech.id, day.id) },
      { label: task.label }
    ]));
    const heading = element("div", "page-heading viewer-title-row");
    const copy = element("div", "");
    copy.appendChild(element("p", "eyebrow", tech.name + " • " + day.label));
    copy.appendChild(element("h1", "", task.label));
    copy.appendChild(element("p", "", task.filename));
    heading.appendChild(copy);
    const actions = element("div", "viewer-actions");
    actions.appendChild(makeLink("← Back to tasks", dayPath(tech.id, day.id), "back-link"));
    heading.appendChild(actions);
    app.appendChild(heading);
    return heading;
  }

  async function renderReactResource(tech, day, task, version) {
    addTaskHeading(tech, day, task);
    const loading = element("div", "loading-state", "Loading the existing React learning material…");
    app.appendChild(loading);
    try {
      const response = await fetch(task.path);
      if (!response.ok) throw new Error("The task file returned HTTP " + response.status + ".");
      if (version !== renderVersion) return;
      loading.remove();

      const panel = element("section", "panel react-material");
      const header = element("div", "panel-header");
      const title = element("div", "panel-heading");
      title.appendChild(element("strong", "", task.kind === "text" ? "Existing notes" : "Existing screenshot"));
      title.appendChild(element("span", "", task.filename));
      header.appendChild(title);
      panel.appendChild(header);

      if (task.kind === "text") {
        const content = await response.text();
        if (version !== renderVersion) return;
        panel.appendChild(element("article", "react-notes", content));
      } else {
        const figure = element("figure", "react-image-preview");
        const image = element("img", "", null);
        image.src = task.path;
        image.alt = "Existing React Day 2 project screenshot";
        figure.appendChild(image);
        panel.appendChild(figure);
      }
      app.appendChild(panel);
    } catch (error) {
      if (version !== renderVersion) return;
      loading.className = "error-state";
      loading.replaceChildren(element("strong", "", "React learning material could not be loaded"), document.createTextNode(error.message + " Make sure the hub is served over HTTP and the task path exists."));
    }
  }

  function renderNodeSample(task) {
    if (task.samples) {
      const panel = element("section", "panel");
      const header = element("div", "panel-header");
      header.appendChild(element("strong", "", "Sample Outputs"));
      panel.appendChild(header);

      const content = element("div", "react-project-content");
      const isExpress = task.samples.some((sample) => sample.route);
      content.appendChild(element("p", "project-status", isExpress
        ? "GitHub Pages serves these static examples. Run Express locally for live responses."
        : "GitHub Pages displays these examples. Run the script locally to see its output."));
      const hasRequests = task.samples.some((sample) => sample.request);
      const isDay5 = task.path.startsWith("../NODE/Day5/");
      const isDay8 = task.path.startsWith("../NODE/Day8/");
      const isDay9 = task.path.startsWith("../NODE/Day9/");
      if (task.path.startsWith("../NODE/Day13/")) {
        const note = text => content.appendChild(element("p", "command-caption", text));
        note("Verified static examples using fictional data. Signatures are omitted. The commands below generate a temporary JWT_SECRET for this PowerShell session. Keep tokens and keys private.");
        if (task.filename === "Task1.js") {
          note("The header identifies HS256. The payload contains the claims. The signature lets a verifier check both parts with the shared key. Decoding alone does not verify the signature.");
        } else if (task.filename === "Task2.js") {
          note("Run the commands below and leave the server running. In Thunder Client, create a GET request to http://localhost:5000/profile. Under Headers, set Authorization to Bearer followed by one space and the token printed by Task2.js. Click Send.");
          note("The authenticate middleware verifies HS256, assigns the decoded claims to req.user and calls next(). Compare the user object below. Send three more requests by removing the header, setting it to Bearer alone, then setting it to Bearer invalid-demo. Stop the server with Ctrl+C.");
        } else {
          note("generateToken signs with HS256 using process.env.JWT_SECRET. Subtract iat (issued at) from exp (expiration) to verify the lifetime of 172,800 seconds, or two days.");
        }
      } else if (task.path.startsWith("../NODE/Day10/")) {
        if (task.filename === "index.js") {
          content.appendChild(element("p", "command-caption", "Use only a demo password here. Before saving a password, hash it and store only the result. If the database leaks, an attacker must guess passwords instead of reading them directly."));
          content.appendChild(element("p", "command-caption", "With saltRounds set to 10, bcrypt generates a fresh random salt for each hash. The same password produces a different hash on each run. bcrypt.compare reads the salt and cost from the stored hash to verify the password."));
          content.appendChild(element("p", "command-caption", "The cost controls how much work bcrypt does. Raising it from 10 to 11 roughly doubles the work for each guess and each login. Lower costs speed up logins but also make guessing faster."));
        } else {
          content.appendChild(element("p", "command-caption", "For a new project, run these commands in an empty folder. npm init -y creates package.json with defaults. npm install bcrypt adds the dependency. Set the module type so the original import works."));
          content.appendChild(element("pre", "command-block", "npm init -y\nnpm install bcrypt\nnpm pkg set type=module"));
          content.appendChild(element("p", "command-caption", "The existing project already has package.json and a lockfile. npm ci installs the locked versions. Check dependencies.bcrypt for the declared range. The script’s final line confirms that the imported bcrypt.hash is a function."));
        }
      } else if (isDay9) {
        content.appendChild(element("p", "command-caption", "GitHub Pages only displays recorded samples. Start MongoDB locally on port 27017 and run the commands below once. In Thunder Client, add a student first, then use the returned _id for update and delete."));
      } else if (isDay8) {
        content.appendChild(element("p", "command-caption", "GitHub Pages cannot run Node.js or MongoDB. Start MongoDB Community Server locally on port 27017, then run the commands below in a new PowerShell window. Wait for the connection message and server URL. In Thunder Client, choose New Request → POST."));
      } else if (isDay5) {
        content.appendChild(element("p", "command-caption", "GitHub Pages cannot run Node.js servers. Start this task locally with the commands below. In Thunder Client, select New Request and use the method and URL shown for each example."));
      } else if (hasRequests) {
        content.appendChild(element("p", "command-caption", "Start the server using the commands below. In a second PowerShell window, try these requests in order. Restarting resets the data."));
      }
      for (const sample of task.samples) {
        if (sample.request) {
          content.appendChild(element("p", "command-caption", "Sample request · " + sample.method + " " + sample.route));
          if (isDay5 || isDay8 || isDay9) {
            content.appendChild(element("pre", "command-block", "http://127.0.0.1:5000" + sample.route));
            if (sample.data) {
              content.appendChild(element("p", "command-caption", "Select Body → JSON, paste this request body and click Send."));
              content.appendChild(element("pre", "command-block", JSON.stringify(sample.data, null, 2)));
            } else {
              content.appendChild(element("p", "command-caption", "Leave the body empty and click Send."));
            }
          } else {
            content.appendChild(element("pre", "command-block", sample.request));
          }
        }
        const label = isDay9 ? "Verified sample response · HTTP " + sample.status
          : isDay8 ? "Static example response · HTTP 201 Created" : sample.request ? "Sample JSON response · HTTP " + sample.status : sample.route
          ? "HTTP 200 · GET " + sample.route + (sample.label ? " · " + sample.label : "")
          : sample.label;
        content.appendChild(element("p", "command-caption", label));
        const output = element("pre", "command-block");
        output.appendChild(element("code", "", sample.body));
        content.appendChild(output);
      }
      content.appendChild(element("p", "command-caption", "Run these PowerShell commands from the repository root with Node.js installed."));
      const command = element("pre", "command-block");
      command.appendChild(element("code", "", task.commands));
      content.appendChild(command);
      if (isDay9) {
        content.appendChild(element("p", "command-caption", "All four requests use the same Express server. Changes persist in day9_practice after you stop the server with Ctrl+C."));
      } else if (isDay8) {
        content.appendChild(element("p", "command-caption", "These settings match .env.example and override .env for this session. Each POST saves a new document in day8_practice with a unique _id. All three routes share one server. Use Ctrl+C to stop it or npm run dev for automatic restarts."));
      } else if (isDay5) {
        content.appendChild(element("p", "command-caption", "Both tasks use port 5000. Press Ctrl+C to stop one before starting the other."));
      } else if (hasRequests) {
        content.appendChild(element("p", "command-caption", "Use npm start for a normal run or npm run dev for automatic restarts. The example .env file sets PORT=5000."));
      } else if (isExpress) {
        content.appendChild(element("p", "command-caption", "You can use npm start in place of npm run dev. Open these addresses while the server is running."));
        const addresses = element("pre", "command-block");
        addresses.appendChild(element("code", "", task.samples.map((sample) => "http://127.0.0.1:5000" + sample.route).join("\n")));
        content.appendChild(addresses);
      }
      panel.appendChild(content);
      return panel;
    }

    const panel = element("section", "panel");
    const header = element("div", "panel-header");
    const heading = element("div", "panel-heading");
    heading.appendChild(element("strong", "", "Verified Sample Output"));
    heading.appendChild(element("span", "", "HTTP 200 · GET " + task.route));
    header.appendChild(heading);
    panel.appendChild(header);

    const content = element("div", "react-project-content");
    content.appendChild(element("p", "project-status", "GitHub Pages displays the saved response. Run the server locally to make a live request."));
    const output = element("pre", "command-block");
    output.appendChild(element("code", "", task.sampleOutput));
    content.appendChild(output);
    content.appendChild(element("p", "command-caption", "With Node.js installed, run these commands from the repository root:"));
    const start = element("pre", "command-block");
    start.appendChild(element("code", "", "cd NODE/Server\nnpm start"));
    content.appendChild(start);
    content.appendChild(element("p", "command-caption", "Open this address in your browser while the server is running:"));
    const address = element("pre", "command-block");
    address.appendChild(element("code", "", "http://localhost:3000" + task.route));
    content.appendChild(address);
    panel.appendChild(content);
    return panel;
  }

  function renderStudentPreview(task) {
    const panel = element("section", "panel");
    const header = element("div", "panel-header");
    header.appendChild(element("strong", "", "Interactive demo · Sample data only · No live MongoDB connection"));
    const frame = element("iframe", "preview-frame");
    frame.title = "Student Management System demo";
    frame.setAttribute("sandbox", "allow-scripts allow-forms");
    frame.referrerPolicy = "no-referrer";
    frame.style.height = "460px";
    // Only this frame receives the port. Never grant same-origin access to the sandbox.
    frame.addEventListener("load", () => {
      const key = "learning-hub.day12.students.v1";
      let records = null;
      try { records = localStorage.getItem(key); } catch { /* Storage unavailable. */ }
      const channel = new MessageChannel();
      channel.port1.onmessage = ({ data }) => {
        if (!frame.isConnected || typeof data !== "string") return;
        try { localStorage.setItem(key, data); } catch { /* Continue in memory. */ }
      };
      frame.contentWindow.postMessage({ type: "day12-init", records }, "*", [channel.port2]);
    });
    frame.src = task.previewUrl;
    panel.append(header, frame);
    return panel;
  }

  function renderStudentGuide(task) {
    const panel = element("section", "panel");
    const content = element("div", "react-project-content");
    const caption = text => content.appendChild(element("p", "command-caption", text));
    const block = text => content.appendChild(element("pre", "command-block", text));
    content.appendChild(element("strong", "", "MVC project structure · NODE/Day12"));
    caption("React renders the views. Express routes send requests to the controller, which reads and writes MongoDB documents through the Mongoose model.");
    block(day12Files.join("\n"));
    caption("Run the full application locally with Node.js and MongoDB running on port 27017. In PowerShell from the repository root, use a separate practice database. These session variables override any existing .env settings.");
    block("cd NODE/Day12/server\nnpm ci\n$env:PORT = '5000'\n$env:MONGO_URI = 'mongodb://127.0.0.1:27017/day12_student_practice'\nnpm start");
    caption("In a second terminal from the repository root, start React and open the local URL printed by Vite.");
    block("cd NODE/Day12/client/client\nnpm ci\nnpm run dev");
    content.appendChild(element("strong", "", "Verified Express and MongoDB responses"));
    caption("Recorded in an isolated database. For local requests, use http://localhost:5000 and replace :id with the _id returned by POST. The final read confirms deletion.");
    for (const [endpoint, status, response, body] of task.samples) {
      caption(endpoint);
      if (body) block(JSON.stringify(body, null, 2));
      caption("Response · HTTP " + status);
      block(JSON.stringify(response, null, 2));
    }
    panel.appendChild(content);
    return panel;
  }

  async function renderCodeTask(tech, day, task, version) {
    addTaskHeading(tech, day, task);
    const isNodeTask = task.kind === "node-task";
    const loading = element("div", "loading-state", isNodeTask ? "Loading the Node.js source…" : "Loading the original React component…");
    app.appendChild(loading);
    try {
      const additionalSources = task.additionalSources || (task.additionalSource ? [task.additionalSource] : []);
      const sources = [task, ...additionalSources];
      const sourceTexts = await Promise.all(sources.map(async function (source) {
        const response = await fetch(source.path);
        if (!response.ok) throw new Error(source.filename + " returned HTTP " + response.status + ".");
        return response.text();
      }));
      if (version !== renderVersion) return;
      loading.remove();

      const grid = element("div", "viewer-grid");
      const sourcePanel = element("section", "panel");
      const sourceHeader = element("div", "panel-header");
      const sourceHeading = element("div", "panel-heading");
      sourceHeading.appendChild(element("strong", "", "Code"));
      sourceHeading.appendChild(element("span", "", task.filename));
      sourceHeader.appendChild(sourceHeading);
      sourcePanel.appendChild(sourceHeader);
      sources.forEach(function (source, index) {
        if (index > 0) {
          const header = element("div", "panel-header");
          const heading = element("div", "panel-heading");
          heading.appendChild(element("strong", "", source.filename));
          header.appendChild(heading);
          sourcePanel.appendChild(header);
        }
        const pre = element("pre", "source-code");
        pre.appendChild(element("code", "", sourceTexts[index]));
        sourcePanel.appendChild(pre);
      });
      grid.appendChild(sourcePanel);

      if (isNodeTask) {
        if (task.previewUrl) {
          app.appendChild(renderStudentPreview(task));
          grid.style.marginTop = "15px";
          grid.appendChild(renderStudentGuide(task));
        } else {
          grid.appendChild(renderNodeSample(task));
        }
        app.appendChild(grid);
        return;
      }

      const previewPanel = element("section", "panel");
      const previewHeader = element("div", "panel-header");
      const previewHeading = element("div", "panel-heading");
      previewHeading.appendChild(element("strong", "", "Live Output"));
      previewHeading.appendChild(element("span", "", "Rendered by the React " + day.label + " app"));
      previewHeader.appendChild(previewHeading);
      previewPanel.appendChild(previewHeader);
      const previewWrap = element("div", "preview-wrap");
      const frame = element("iframe", "preview-frame");
      frame.title = task.label + " live React output";
      frame.setAttribute("sandbox", task.allowForms ? "allow-scripts allow-forms" : "allow-scripts");
      frame.style.height = task.id === "CourseDetails.jsx" ? "640px" : "460px";
      frame.referrerPolicy = "no-referrer";
      frame.src = task.previewUrl;
      previewWrap.appendChild(frame);
      previewPanel.appendChild(previewWrap);
      grid.appendChild(previewPanel);
      app.appendChild(grid);
    } catch (error) {
      if (version !== renderVersion) return;
      loading.className = "error-state";
      const title = isNodeTask ? "Node.js source could not be loaded" : "React component could not be loaded";
      const hint = isNodeTask ? " Make sure the Hub is served over HTTP and the source files exist." : " Make sure the Hub is served over HTTP and the source files and preview site exist.";
      loading.replaceChildren(element("strong", "", title), document.createTextNode(error.message + hint));
    }
  }

  function renderReactProject(tech, day, task, version) {
    addTaskHeading(tech, day, task);
    const instructions = element("div", "instructions");
    instructions.appendChild(element("span", "", "ⓘ"));
    const copy = element("div", "");
    copy.appendChild(element("strong", "", "Open the existing Vite React project. "));
    copy.appendChild(document.createTextNode("The project uses Vite to compile its JSX. Its source files and dependencies are left in place."));
    instructions.appendChild(copy);
    app.appendChild(instructions);

    const panel = element("section", "panel react-project-panel");
    const header = element("div", "panel-header");
    const title = element("div", "panel-heading");
    title.appendChild(element("strong", "", "Day 4 React Router Practice"));
    title.appendChild(element("span", "", "Existing project: " + task.path));
    header.appendChild(title);
    panel.appendChild(header);
    const content = element("div", "react-project-content");
    const status = element("p", "project-status", "Checking the configured GitHub Pages URL…");
    content.appendChild(status);
    const actions = element("div", "viewer-actions");
    const openLink = makeLink("Open GitHub Pages React app ↗", task.previewUrl, "button button-primary");
    openLink.target = "_blank";
    openLink.rel = "noopener noreferrer";
    actions.appendChild(openLink);
    content.appendChild(actions);
    content.appendChild(element("p", "command-caption", "For local development, run this exact command in PowerShell:"));
    const command = element("pre", "command-block");
    command.appendChild(element("code", "", task.startCommand));
    content.appendChild(command);
    panel.appendChild(content);
    app.appendChild(panel);

    fetch(task.previewUrl, { cache: "no-store" }).then(function (response) {
      if (version !== renderVersion) return;
      if (!response.ok) throw new Error("HTTP " + response.status);
      status.className = "project-status project-status--ready";
      status.textContent = "GitHub Pages responded at " + task.previewUrl + ".";
    }).catch(function () {
      if (version !== renderVersion) return;
      status.className = "project-status";
      status.textContent = "The hosted app could not be confirmed from this page. Open the GitHub Pages link to check its current deployment.";
    });
  }

  function buildPreviewDocument(source) {
    const csp = "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; connect-src https://jsonplaceholder.typicode.com https://dummyjson.com; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'\">";
    const capture = [
      "(function(){",
      "function stringify(value){if(typeof value==='string')return value;try{var result=JSON.stringify(value);return result===undefined?String(value):result;}catch(error){return String(value);}}",
      "function send(method,args){var values=Array.prototype.map.call(args,stringify);parent.postMessage({__backendLearningHub:true,method:method,values:values},'*');}",
      "['log','info','warn','error'].forEach(function(method){var original=console[method].bind(console);console[method]=function(){send(method,arguments);original.apply(console,arguments);};});",
      "window.addEventListener('error',function(event){send('error',[event.message||'Script error']);});",
      "window.addEventListener('unhandledrejection',function(event){send('error',['Unhandled promise rejection',event.reason]);});",
      "})();"
    ].join("");
    const bootTag = "<script>" + capture + "</scr" + "ipt>";
    const headPattern = /<head\b[^>]*>/i;
    if (headPattern.test(source)) return source.replace(headPattern, function (head) { return head + csp + bootTag; });
    return "<!doctype html><html><head>" + csp + bootTag + "</head><body>" + source + "</body></html>";
  }

  async function renderTask(tech, day, filename, version) {
    const registeredTask = day.tasks.find(function (item) { return taskId(item) === filename; });
    const task = typeof registeredTask === "string"
      ? { label: taskLabel(registeredTask), filename: registeredTask, path: "../JS/" + day.id + "/" + registeredTask, kind: "html" }
      : registeredTask;
    if (task.kind === "text" || task.kind === "image") return renderReactResource(tech, day, task, version);
    if (task.kind === "react-component" || task.kind === "node-task") return renderCodeTask(tech, day, task, version);
    if (task.kind === "react-project") return renderReactProject(tech, day, task, version);

    const heading = addTaskHeading(tech, day, task);

    const actions = element("div", "viewer-actions");
    const originalLink = makeLink("Open original ↗", task.path, "button");
    originalLink.target = "_blank";
    originalLink.rel = "noopener noreferrer";
    actions.appendChild(originalLink);
    heading.appendChild(actions);
    app.appendChild(heading);

    const instructions = element("div", "instructions");
    instructions.appendChild(element("span", "", "ⓘ"));
    const instructionText = element("div", "");
    instructionText.appendChild(element("strong", "", "Instructions "));
    instructionText.appendChild(document.createTextNode("No separate instructions file exists for this task. Review the source and run its preview."));
    instructions.appendChild(instructionText);
    app.appendChild(instructions);

    const loading = element("div", "loading-state", "Loading the original task source…");
    app.appendChild(loading);
    try {
      const response = await fetch(task.path);
      if (!response.ok) throw new Error("The task file returned HTTP " + response.status + ".");
      const sourceText = await response.text();
      if (version !== renderVersion) return;
      loading.remove();

      const grid = element("div", "viewer-grid");
      const sourcePanel = element("section", "panel");
      const sourceHeader = element("div", "panel-header");
      const sourceHeading = element("div", "panel-heading");
      sourceHeading.appendChild(element("strong", "", "Task source"));
      sourceHeading.appendChild(element("span", "", "Original HTML, displayed as text"));
      sourceHeader.appendChild(sourceHeading);
      sourcePanel.appendChild(sourceHeader);
      const pre = element("pre", "source-code");
      const code = element("code", "");
      code.textContent = sourceText;
      pre.appendChild(code);
      sourcePanel.appendChild(pre);
      grid.appendChild(sourcePanel);

      const previewPanel = element("section", "panel");
      const previewHeader = element("div", "panel-header");
      const previewHeading = element("div", "panel-heading");
      previewHeading.appendChild(element("strong", "", "Live preview"));
      previewHeading.appendChild(element("span", "", "Runs inside a sandboxed iframe"));
      previewHeader.appendChild(previewHeading);
      const runButton = element("button", "button button-primary", "▶ Run preview");
      runButton.type = "button";
      previewHeader.appendChild(runButton);
      previewPanel.appendChild(previewHeader);

      const previewWrap = element("div", "preview-wrap");
      const placeholder = element("div", "preview-placeholder");
      placeholder.appendChild(element("strong", "", "Preview is ready"));
      placeholder.appendChild(element("span", "", "Run the original HTML and JavaScript in the isolated preview frame."));
      previewWrap.appendChild(placeholder);
      const frame = element("iframe", "preview-frame");
      frame.title = task.label + " sandboxed preview";
      frame.setAttribute("sandbox", "allow-scripts");
      frame.srcdoc = "<!doctype html><html><body></body></html>";
      previewWrap.appendChild(frame);
      previewPanel.appendChild(previewWrap);

      const consolePanel = element("div", "console-panel");
      const consoleTitle = element("div", "console-title", "Task console output");
      const list = element("ol", "console-list");
      const emptyMessage = element("li", "console-empty", "No output yet. Run the preview to execute this task’s JavaScript.");
      list.appendChild(emptyMessage);
      consolePanel.appendChild(consoleTitle);
      consolePanel.appendChild(list);
      previewPanel.appendChild(consolePanel);
      grid.appendChild(previewPanel);
      app.appendChild(grid);

      activePreview = { frame: frame, list: list, emptyMessage: emptyMessage };
      runButton.addEventListener("click", function () {
        list.replaceChildren();
        list.appendChild(emptyMessage);
        placeholder.hidden = true;
        frame.srcdoc = buildPreviewDocument(sourceText);
      });
    } catch (error) {
      if (version !== renderVersion) return;
      loading.className = "error-state";
      loading.replaceChildren(element("strong", "", "Task source could not be loaded"), document.createTextNode(error.message + " Make sure the hub is served over HTTP and the task path exists."));
    }
  }

  function renderNotFound() {
    app.appendChild(addBreadcrumbs([{ label: "Technologies", href: "#/" }, { label: "Not found" }]));
    app.appendChild(addPageHeading("Page not found", "This technology, day, or task is not in the current task registry.", "#/", "All technologies"));
  }

  function render() {
    const version = ++renderVersion;
    activePreview = null;
    app.replaceChildren();
    const route = parseRoute();
    if (route.type === "home") { renderHome(); return; }
    if (route.type === "invalid") { renderNotFound(); return; }
    const tech = technologies.find(function (item) { return item.id === route.techId; });
    if (!tech) { renderNotFound(); return; }
    if (route.type === "technology") { renderTechnology(tech); return; }
    const day = tech.days.find(function (item) { return item.id === route.dayId; });
    if (!day) { renderNotFound(); return; }
    if (route.type === "day") { renderDay(tech, day); return; }
    if (route.type === "task") {
      if (!day.tasks.some(function (task) { return taskId(task) === route.filename; })) { renderNotFound(); return; }
      renderTask(tech, day, route.filename, version);
      return;
    }
    renderNotFound();
  }

  window.addEventListener("hashchange", render);
  render();
})();
