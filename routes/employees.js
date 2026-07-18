const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM EMPLOYEE');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { first_name, last_name, role, phone, email, salary, hire_date } = req.body;
        const [result] = await db.query(
            'INSERT INTO EMPLOYEE (first_name, last_name, role, phone, email, salary, hire_date) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [first_name, last_name, role, phone, email, salary, hire_date]
        );
        res.json({ message: 'Employee added!', employee_id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const { first_name, last_name, role, phone, email, salary, hire_date } = req.body;
        await db.query(
            'UPDATE EMPLOYEE SET first_name=?, last_name=?, role=?, phone=?, email=?, salary=?, hire_date=? WHERE employee_id=?',
            [first_name, last_name, role, phone, email, salary, hire_date, req.params.id]
        );
        res.json({ message: 'Employee updated!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM EMPLOYEE WHERE employee_id=?', [req.params.id]);
        res.json({ message: 'Employee deleted!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;