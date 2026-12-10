import http from "node:http";
import { greet } from "./greet.js";
import { add } from "./math.js";
import { checkEvenOdd } from "./number.js";
import { Multiply, subtract } from "./calculator.js";

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");

    const { pathname } = new URL(req.url, "http://localhost");

    switch (pathname) {
        case "/":
            res.end("Hello, World!");
            break;
        case "/greet":
            res.end(greet("Node.js"));
            break;
        case "/add":
            res.end(`Addition = ${add(5, 3)}`);
            break;
        case "/even-odd":
            res.end(`8 is ${checkEvenOdd(8)}\n7 is ${checkEvenOdd(7)}`);
            break;
        case "/calculator":
            res.end(`Multiplication = ${Multiply(8, 3)}, Subtraction = ${subtract(8, 3)}`);
            break;
        default:
            res.statusCode = 404;
            res.end("Task route not found");
    }
});

const port = Number(process.env.PORT || 3000);

server.listen(port, () => {
    console.log(`Server is running on port ${server.address().port}`);
});
