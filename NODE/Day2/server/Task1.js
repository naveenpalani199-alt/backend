import path from "path";

const filePath = path.join(
    "documents",
    "reports",
    "students.csv"
);

console.log(filePath);
console.log(path.dirname(filePath));
console.log(path.basename(filePath));
console.log(path.extname(filePath));
