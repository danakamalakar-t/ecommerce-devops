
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

// Start server
app.listen(PORT, () => {
    console.log(
        `Server running at http://localhost:${PORT}`
    );
});
