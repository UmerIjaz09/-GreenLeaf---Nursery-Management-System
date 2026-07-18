const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT o.*, 
                CONCAT(c.first_name,' ',c.last_name) AS customer_name,
                CONCAT(e.first_name,' ',e.last_name) AS employee_name
            FROM ORDER_TABLE o
            JOIN CUSTOMER c ON o.customer_id = c.customer_id
            JOIN EMPLOYEE e ON o.employee_id = e.employee_id
        `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
    try {
        const [order] = await db.query(
            'SELECT * FROM ORDER_TABLE WHERE order_id=?', [req.params.id]
        );
        const [items] = await db.query(`
            SELECT oi.*, p.name AS plant_name
            FROM ORDER_ITEM oi
            JOIN PLANT p ON oi.plant_id = p.plant_id
            WHERE oi.order_id=?
        `, [req.params.id]);
        res.json({ order: order[0], items });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { customer_id, employee_id, order_date, status, total_amount } = req.body;
        const [result] = await db.query(
            'INSERT INTO ORDER_TABLE (customer_id, employee_id, order_date, status, total_amount) VALUES (?, ?, ?, ?, ?)',
            [customer_id, employee_id, order_date, status, total_amount]
        );
        res.json({ message: 'Order created!', order_id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const { status, total_amount } = req.body;
        await db.query(
            'UPDATE ORDER_TABLE SET status=?, total_amount=? WHERE order_id=?',
            [status, total_amount, req.params.id]
        );
        res.json({ message: 'Order updated!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;