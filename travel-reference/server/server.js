require("dotenv").config();

console.log("PORT:", process.env.PORT);
console.log("MONGO_URI Exists:", !!process.env.MONGO_URI);

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});