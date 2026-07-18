const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM SUPPLIER');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { name, contact_person, phone, email, address } = req.body;
        const [result] = await db.query(
            'INSERT INTO SUPPLIER (name, contact_person, phone, email, address) VALUES (?, ?, ?, ?, ?)',
            [name, contact_person, phone, email, address]
        );
        res.json({ message: 'Supplier added!', supplier_id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const { name, contact_person, phone, email, address } = req.body;
        await db.query(
            'UPDATE SUPPLIER SET name=?, contact_person=?, phone=?, email=?, address=? WHERE supplier_id=?',
            [name, contact_person, phone, email, address, req.params.id]
        );
        res.json({ message: 'Supplier updated!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM SUPPLIER WHERE supplier_id=?', [req.params.id]);
        res.json({ message: 'Supplier deleted!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;