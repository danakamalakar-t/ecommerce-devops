
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = 3000;
/* const result = await pool.query(
    "SELECT id, name, price::float AS price FROM products ORDER BY id"
);
 
res.json(result.rows);*/

app.use(cors());
app.use(express.json());

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        message: "SMART STORE Backend is running!",
        status: "OK"
    });
});

// Get products from PostgreSQL
app.get("/api/products", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM products ORDER BY id"
        );

        res.json(result.rows);

    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            message: "Unable to fetch products"
        });
    }
});

// CREATE - Add a new product
app.post("/api/products", async (req, res) => {
    try {
        const { name, price } = req.body;

        if (!name || price === undefined || !Number.isFinite(Number(price)) || Number(price) <= 0) {
            return res.status(400).json({
                message: "Please provide a valid product name and price"
            });
        }

        const result = await pool.query(
            "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *",
            [name, price]
        );

        res.status(201).json({
            message: "Product added successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error("Database error:", error.message);
        res.status(500).json({
            message: "Unable to add product"
        });
    }
});

// UPDATE - Update product details
app.put("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        if (
            !name ||
            price === undefined ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: "Please provide a valid product name and price"
            });
        }

        const result = await pool.query(
            "UPDATE products SET name = $1, price = $2 WHERE id = $3 RETURNING *",
            [name, price, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error("Database error:", error.message);
        res.status(500).json({
            message: "Unable to update product"
        });
    }
});

// DELETE - Delete a product
app.delete("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const result = await pool.query(
            "DELETE FROM products WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error("Database error:", error.message);
        res.status(500).json({
            message: "Unable to delete product"
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(
        `Server running at http://localhost:${PORT}`
    );
});
