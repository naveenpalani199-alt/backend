import express from 'express'

const router = express.Router()

let products = [
    { id: 1, name: "Samsung", category: "mobile" },
    { id: 2, name: "Dell", category: "laptop" },
    { id: 3, name: "Apple", category: "mobile" }
];

// GET all products and category
router.get("/", (req, res) => {
    const category = req.query.category;

    const result = category
        ? products.filter(e => e.category === category)
        : products;

    res.json(result);
});

// GET by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(e => e.id === id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
});

// POST
router.post("/", (req, res) => {
    products.push(req.body);
    res.json(products);
});

export default router;
