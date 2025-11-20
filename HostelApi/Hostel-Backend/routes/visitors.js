const express = require('express');
const router = express.Router();
const pool = require('../db');
const multer = require('multer');

// Upload folder
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// GET ALL VISITORS
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`SELECT * FROM visitors ORDER BY id DESC`);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// ADD VISITOR
router.post('/add', upload.single("photo"), async (req, res) => {
    try {
        const { visitor_name, visitor_phone, visitor_id_number, student_id, notes } = req.body;

        const photo_path = req.file ? req.file.filename : null;

        const [r] = await pool.query(
            `INSERT INTO visitors (visitor_name, visitor_phone, visitor_id_number, student_id, notes, photo_path) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [visitor_name, visitor_phone, visitor_id_number, student_id, notes, photo_path]
        );

        res.json({ success: true, id: r.insertId });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
