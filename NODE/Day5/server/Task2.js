import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.post("/students", (req, res) => {
    const { name, age, course } = req.body

    res.status(201).json({
        message: "Student received successfully",
        student: { name, age, course }
    })
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})