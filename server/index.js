 require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const organizationRoutes = require("./routes/organizationRoutes");
const authRoutes = require("./routes/authRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const productRoutes = require("./routes/productRoutes");
const customerRoutes=require("./routes/customerRoutes");
const app = express();

// Connect Database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/organizations", organizationRoutes);
app.use("/products", productRoutes);
app.use("/customers",customerRoutes);

app.get("/", (req, res) => {
    res.send("🚀 BusinessOS Enterprise API Running");
});

// Global Error Middleware (Always Last)
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});