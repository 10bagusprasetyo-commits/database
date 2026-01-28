import express from "express";
import { getAllProducts, addProduct, updateProduct, deleteProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getAllProducts);         // Lihat semua obat
router.post("/", addProduct);            // Tambah obat baru
router.put("/:id", updateProduct);       // Edit obat (pake ID)
router.delete("/:id", deleteProduct);    // Hapus obat (pake ID)

export default router;