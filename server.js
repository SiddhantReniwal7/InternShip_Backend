// server.js
const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const protectedRoutes = require("./routes/protectedRoutes");

// ⭐ Correct — Movie Routes import
const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use(express.json());

// Connect DB
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("Backend + Database working!");
});

// USER ROUTES (Day 2 + Day 3)
app.use("/api/users", userRoutes);

// PROTECTED ROUTES (Day 3)
app.use("/api", protectedRoutes);

// ⭐ DAY 4 — Movie CRUD Routes
app.use("/api/movies", movieRoutes);

const cors = require("cors");
app.use(cors());

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
