import db from "../config/db.js";

const year = 2025; // Ganti ke 2024 kalau data di DB lo tahun lalu

// 1. Produk obat paling banyak dibeli
export const getMostBoughtObat = (req, res) => {
  const sql = `SELECT p.PRODUCT_NAME, SUM(od.QTY) as Total FROM products p JOIN order_details od ON p.PRODUCT_ID = od.PRODUCT_ID WHERE p.CATEGORY_ID LIKE 'OB-%' AND od.ORDER_ID IN (SELECT ORDER_ID FROM orders WHERE YEAR(ORDER_DATE) = ${year}) GROUP BY p.PRODUCT_ID ORDER BY Total DESC LIMIT 1`;
  db.query(sql, (err, result) => res.json(err || result));
};

// 5. 10 Produk Obat Terlaris
export const getTop10Obat = (req, res) => {
  const sql = `SELECT p.PRODUCT_NAME, SUM(od.QTY) as Total FROM products p JOIN order_details od ON p.PRODUCT_ID = od.PRODUCT_ID WHERE p.CATEGORY_ID LIKE 'OB-%' AND od.ORDER_ID IN (SELECT ORDER_ID FROM orders WHERE YEAR(ORDER_DATE) = ${year}) GROUP BY p.PRODUCT_ID ORDER BY Total DESC LIMIT 10`;
  db.query(sql, (err, result) => res.json(err || result));
};

// 6. Profit Bulanan per Produk Obat
export const getMonthlyObatProfit = (req, res) => {
  const sql = `SELECT p.PRODUCT_NAME, MONTH(o.ORDER_DATE) as Bulan, SUM((od.PRICE - p.PURCHASE_PRICE) * od.QTY) as Profit FROM products p JOIN order_details od ON p.PRODUCT_ID = od.PRODUCT_ID JOIN orders o ON od.ORDER_ID = o.ORDER_ID WHERE p.CATEGORY_ID LIKE 'OB-%' AND YEAR(o.ORDER_DATE) = ${year} GROUP BY p.PRODUCT_ID, Bulan`;
  db.query(sql, (err, result) => res.json(err || result));
};

// ... (Fungsi 2, 3, 4, 7, 8, 9, 10 tinggal ikuti pola ekspor yang sama)
export const getTopOrderCustomer = (req, res) => { /* query nomor 2 */ };
export const getHighestValueCustomer = (req, res) => { /* query nomor 3 */ };
export const getMostItemsCustomer = (req, res) => { /* query nomor 4 */ };
export const getMonthlyObatSales = (req, res) => { /* query nomor 7 */ };
export const getMonthlyCustomerOrder = (req, res) => { /* query nomor 8 */ };
export const getMonthlyCustomerNominal = (req, res) => { /* query nomor 9 */ };
export const getMonthlyCashierService = (req, res) => { /* query nomor 10 */ };