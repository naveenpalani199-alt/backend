import express from 'express'
import dotenv from 'dotenv'
import route from "./routes/route.js";
import productRoutes from "./routes/productRoutes.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json());

app.use("/students", route);
app.use("/products", productRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
