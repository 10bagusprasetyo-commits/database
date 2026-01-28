import db from "../config/db.js";

// Ambil semua user
export const getAllUsers = (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// Ambil satu user berdasarkan ID (BIAR GAK ERROR!)
export const getUserById = (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM users WHERE USER_ID = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
};

// Tambah user baru
export const createUser = (req, res) => {
    const { USER_ID, USERNAME, PASSWORD, ROLE } = req.body;
    const sql = "INSERT INTO users (USER_ID, USERNAME, PASSWORD, ROLE) VALUES (?, ?, ?, ?)";
    db.query(sql, [USER_ID, USERNAME, PASSWORD, ROLE], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "User berhasil ditambah!" });
    });
};

// Hapus user
export const deleteUser = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM users WHERE USER_ID = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "User berhasil dihapus!" });
    });
};