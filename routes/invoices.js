const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT i.*, 
                CONCAT(c.first_name,' ',c.last_name) AS customer_name,
                o.order_date, o.status AS order_status
            FROM INVOICE i
            JOIN ORDER_TABLE o ON i.order_id = o.order_id
            JOIN CUSTOMER   c ON o.customer_id = c.customer_id
        `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { order_id, issue_date, due_date, amount_due, amount_paid, payment_status, payment_method } = req.body;
        const [result] = await db.query(
            'INSERT INTO INVOICE (order_id, issue_date, due_date, amount_due, amount_paid, payment_status, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [order_id, issue_date, due_date, amount_due, amount_paid, payment_status, payment_method]
        );
        res.json({ message: 'Invoice created!', invoice_id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const { amount_paid, payment_status, payment_method } = req.body;
        await db.query(
            'UPDATE INVOICE SET amount_paid=?, payment_status=?, payment_method=? WHERE invoice_id=?',
            [amount_paid, payment_status, payment_method, req.params.id]
        );
        res.json({ message: 'Invoice updated!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;