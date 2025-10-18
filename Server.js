import express from "express";
import dotenv from "dotenv";
import connectDB from "./Database/db.js";
import accountRoutes from "./routes/accountRoutes.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());

// ✅ Health check route
app.get("/", (req, res) => {
  res.send("✅ API is running fine!");
});

// ✅ Mount routes
app.use("/api/users", accountRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
