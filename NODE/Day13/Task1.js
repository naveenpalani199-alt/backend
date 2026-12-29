import "dotenv/config";
import jwt from "jsonwebtoken";

const payload = {
    userId: 101,
    role: "admin"
};

const secretKey = process.env.JWT_SECRET;

const token = jwt.sign(payload, secretKey, {
    algorithm: "HS256",
    expiresIn: "1h"
});

console.log("JWT Token:", token);

const [header, data, signature] = token.split(".");

console.log("Header:", header);
console.log("Payload:", data);
console.log("Signature:", signature);

const decoded = jwt.decode(token, { complete: true });

console.log("Decoded Header:", decoded.header);
console.log("Decoded Payload:", decoded.payload);