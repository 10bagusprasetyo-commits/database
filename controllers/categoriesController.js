import db from "../config/db.js";

// READ: Ambil semua kategori (fokus ke OB-)
export const getAllCategories = (req, res) => {
    db.query("SELECT * FROM product_categories", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// CREATE: Tambah kategori baru
export const createCategory = (req, res) => {
    const { CATEGORY_ID, CATEGORY_NAME } = req.body;
    const sql = "INSERT INTO product_categories (CATEGORY_ID, CATEGORY_NAME) VALUES (?, ?)";
    db.query(sql, [CATEGORY_ID, CATEGORY_NAME], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Kategori berhasil ditambah!", id: CATEGORY_ID });
    });
};

// UPDATE: Edit nama kategori
export const updateCategory = (req, res) => {
    const { id } = req.params; // ID kategori (misal: OB-BTF)
    const { CATEGORY_NAME } = req.body;
    const sql = "UPDATE product_categories SET CATEGORY_NAME = ? WHERE CATEGORY_ID = ?";
    db.query(sql, [CATEGORY_NAME, id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Kategori berhasil diupdate!" });
    });
};

// DELETE: Hapus kategori
export const deleteCategory = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM product_categories WHERE CATEGORY_ID = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Kategori berhasil dihapus!" });
    });
};