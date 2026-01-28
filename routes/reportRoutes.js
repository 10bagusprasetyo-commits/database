import express from "express";
import * as r from "../controllers/reportController.js";

const router = express.Router();

router.get("/1", r.getMostBoughtObat);
router.get("/5", r.getTop10Obat);
router.get("/6", r.getMonthlyObatProfit);
// ... tambahkan /2, /3, /4, /7, /8, /9, /10 sesuai urutan

export default router;