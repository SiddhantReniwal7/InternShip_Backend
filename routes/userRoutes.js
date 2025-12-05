const express = require("express");
const { registerUser, loginUser } = require("../controllers/userController");

const router = express.Router();

// DAY 2 — Signup
router.post("/signup", registerUser);

// DAY 3 — Login
router.post("/login", loginUser);

module.exports = router;
