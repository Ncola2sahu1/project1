const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const aiRoutes = require("./routes/aiRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const routeRoutes = require("./routes/routeRoutes");
const app = express();

// Middleware
app.use("/api/weather", weatherRoutes);
app.use(cors());
app.use("/api/route", routeRoutes);
app.use(express.json());
app.use(cookieParser());
app.use("/api", aiRoutes);
// Test Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "🚀 AskMePlease Travel API is running successfully!"
    });
});

module.exports = app;