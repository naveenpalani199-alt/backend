import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import studentRoutes from './routes/studentRoutes.js'

dotenv.config();

const app = express();
connectDB()

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use("/students", studentRoutes);

app.get("/", (req, res) => {
    res.send("Server Running Successfully");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
