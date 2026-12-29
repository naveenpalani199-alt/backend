import "dotenv/config";
import express from "express";
import jwt from "jsonwebtoken";
import authenticate from "./middleware/authenticate.js";

const app = express();

app.use(express.json());

const token = jwt.sign(
    { userId: 101, role: "admin" },
    process.env.JWT_SECRET,
    { algorithm: "HS256", expiresIn: "1h" }
);

console.log("JWT Token:", token);

app.get("/profile", authenticate, (req, res) => {
    res.json({
        message: "Access granted",
        user: req.user
    });
});

app.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
});