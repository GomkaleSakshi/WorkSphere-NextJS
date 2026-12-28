const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../db");
const { authenticate, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            "INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING id,name,email,role",
            [name, email, hashedPassword]
        );

        res.status(201).json(result.rows[0]);
    } catch {
        res.status(400).json({ message: "Registration failed" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await pool.query(
            "SELECT * FROM users WHERE email=$1",
            [email]
        );

        const user = result.rows[0];

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ token });
    } catch {
        res.status(500).json({ message: "Login failed" });
    }
});

router.get("/profile", authenticate, (req, res) => {
    res.json({ message: "Protected profile", user: req.user });
});

router.get("/admin", authenticate, authorize("admin"), (req, res) => {
    res.json({ message: "Admin access granted" });
});

module.exports = router;