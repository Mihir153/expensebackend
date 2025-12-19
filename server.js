const express = require("express");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");
const expenseRoutes = require("./routes/expenseRoutes");
const groupRoutes = require("./routes/groupRoutes");
const settlementRoutes = require("./routes/settlementRoutes");
const cors = require("cors");

dotenv.config();
console.log("Mongo URI:", process.env.MONGO_URI);

const app = express();
connectDB();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);
// Middleware
app.use(express.json());

// Test route (health check)
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Expense backend server is running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api", expenseRoutes);
app.use("/api", groupRoutes);
app.use("/api", settlementRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
