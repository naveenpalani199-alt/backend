import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
    productName: String,
    price: Number,
    category: String,
    stock: Number,
    rating: Number
})

const Product = mongoose.model("Product", productSchema)

export default Product
