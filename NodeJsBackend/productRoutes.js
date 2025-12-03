const express = require("express");
const router = express.Router();
const db = require("./db");

// GET all products
router.get("/", (req, res) => {
    db.query("SELECT * FROM products", (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// GET a single product
router.get("/:id", (req, res) => {
    db.query(
        "SELECT * FROM products WHERE id = ?",
        [req.params.id],
        (err, results) => {
            if (err) throw err;
            res.json(results[0] || {});
        }
    );
});

// CREATE a product
router.post("/", (req, res) => {
    const { name, price, img } = req.body;
    db.query(
        "INSERT INTO products (name, price, img) VALUES (?, ?, ?)",
        [name, price, img],
        (err, result) => {
            if (err) throw err;
            res.json({ id: result.insertId, name, price });
        }
    );
});

// DELETE a product
router.delete("/:id", (req, res) => {
    db.query(
        "DELETE FROM products WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) throw err;
            res.json({ message: "Product deleted" });
        }
    );
});

module.exports = router;
