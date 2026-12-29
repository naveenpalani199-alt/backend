import dotenv from "dotenv";
import jwt from 'jsonwebtoken'
import generateToken from "./utils/generateToken.js";

dotenv.config();

const token = generateToken({
    id: 1,
    name: "user"
});

console.log("JWT Token:", token);

const decoded = jwt.decode(token);

console.log("Decoded Payload:", decoded);