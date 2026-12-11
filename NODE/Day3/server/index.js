import express from "express";
import dotenv from "dotenv";
import { createFile } from "./fs.js";
import { getPathDetails } from "./path.js";
import { getOsDetails } from "./os.js";

dotenv.config({ quiet: true });

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.get("/", (req, res) => {
    res.send("Express Server Running");
});

app.get("/file", (req, res) => {
    const result = createFile();
    res.json(result);
});

app.get("/path", (req, res) => {
    res.json(getPathDetails());
});

app.get("/os", (req, res) => {
    res.json(getOsDetails());
});
app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server is running on port ${PORT}`);
});