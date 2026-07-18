const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM CUSTOMER');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { first_name, last_name, phone, email, address } = req.body;
        const [result] = await db.query(
            'INSERT INTO CUSTOMER (first_name, last_name, phone, email, address) VALUES (?, ?, ?, ?, ?)',
            [first_name, last_name, phone, email, address]
        );
        res.json({ message: 'Customer added!', customer_id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const { first_name, last_name, phone, email, address } = req.body;
        await db.query(
            'UPDATE CUSTOMER SET first_name=?, last_name=?, phone=?, email=?, address=? WHERE customer_id=?',
            [first_name, last_name, phone, email, address, req.params.id]
        );
        res.json({ message: 'Customer updated!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM CUSTOMER WHERE customer_id=?', [req.params.id]);
        res.json({ message: 'Customer deleted!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;