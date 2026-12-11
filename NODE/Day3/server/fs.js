import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const createFile = () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), "student-practice-"));
    const file = path.join(directory, "student.txt");

    try {
        fs.writeFileSync(file, "Name: Arun", { flag: "wx" });
        const original = fs.readFileSync(file, "utf8");

        fs.appendFileSync(file, "\nCourse: MERN");
        const updated = fs.readFileSync(file, "utf8");

        return { original, updated, message: "File deleted successfully" };
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
};
