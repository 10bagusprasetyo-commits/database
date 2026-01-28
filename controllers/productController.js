import db from "../config/db.js";

// READ: Ambil semua produk obat (OB-)
export const getAllProducts = (req, res) => {
    db.query("SELECT * FROM products WHERE CATEGORY_ID LIKE 'OB-%'", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// CREATE: Tambah produk obat baru
export const addProduct = (req, res) => {
    const { PRODUCT_ID, PRODUCT_NAME, CATEGORY_ID, PURCHASE_PRICE, PRICE, STOCK } = req.body;
    const sql = "INSERT INTO products (PRODUCT_ID, PRODUCT_NAME, CATEGORY_ID, PURCHASE_PRICE, PRICE, STOCK) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [PRODUCT_ID, PRODUCT_NAME, CATEGORY_ID, PURCHASE_PRICE, PRICE, STOCK], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Produk berhasil ditambah!", id: PRODUCT_ID });
    });
};

// UPDATE: Edit data produk
export const updateProduct = (req, res) => {
    const { id } = req.params;
    const { PRODUCT_NAME, PRICE, STOCK } = req.body;
    const sql = "UPDATE products SET PRODUCT_NAME = ?, PRICE = ?, STOCK = ? WHERE PRODUCT_ID = ?";
    db.query(sql, [PRODUCT_NAME, PRICE, STOCK, id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Produk berhasil diupdate!" });
    });
};

// DELETE: Hapus produk
export const deleteProduct = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM products WHERE PRODUCT_ID = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Produk berhasil dihapus!" });
    });
};