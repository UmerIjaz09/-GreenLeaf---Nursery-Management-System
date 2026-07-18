const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM CATEGORY');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { name, description } = req.body;
        const [result] = await db.query(
            'INSERT INTO CATEGORY (name, description) VALUES (?, ?)',
            [name, description]
        );
        res.json({ message: 'Category added!', category_id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const { name, description } = req.body;
        await db.query(
            'UPDATE CATEGORY SET name=?, description=? WHERE category_id=?',
            [name, description, req.params.id]
        );
        res.json({ message: 'Category updated!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM CATEGORY WHERE category_id=?', [req.params.id]);
        res.json({ message: 'Category deleted!' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;