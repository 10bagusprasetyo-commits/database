import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Import Semua Rute
import productRouter from "./routes/productRouter.js";
import categoriesRoutes from "./routes/categoriesRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Mapping Rute ke URL
app.use("/api/products", productRouter);
app.use("/api/categories", categoriesRoutes);
app.use("/api/users", userRoutes);
app.use("/api/reports", reportRoutes); // Ini untuk laporan 1-10

// Home route biar gak "Cannot GET /"
app.get("/", (req, res) => {
    res.send("🚀 Backend Genexmart Berhasil Jalan!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server nyala di http://localhost:${PORT}`);
});