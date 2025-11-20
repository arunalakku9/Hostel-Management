const express = require('express');
const router = express.Router();
const pool = require('../db');


router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`SELECT * FROM emergency_contacts ORDER BY id DESC`);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});



router.post('/', async (req, res) => {
try {
const { name, relation, phone, notes } = req.body;
const [r] = await pool.query(`INSERT INTO emergency_contacts (name, relation, phone, notes) VALUES (?,?,?,?)`, [name, relation, phone, notes]);
res.json({ success: true, id: r.insertId });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


module.exports = router;