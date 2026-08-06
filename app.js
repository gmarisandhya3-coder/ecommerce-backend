const express = require("express");
const cors = require("cors");
const path = require("path");

require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Make uploads folder public
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Home Route
app.get("/", (req, res) => {
    res.send("E-Commerce API Running");
});

// Route Middleware
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});