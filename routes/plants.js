const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

// GET all plants
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.*, c.name AS category_name
            FROM PLANT p
            JOIN CATEGORY c ON p.category_id = c.category_id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single plant by ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM PLANT WHERE plant_id = ?',
            [req.params.id]
        );
        if (rows.length === 0) return res.status(404).json({ error: 'Plant not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST add new plant
router.post('/', async (req, res) => {
    try {
        const { category_id, name, species, price, stock_quantity, care_instructions, season } = req.body;
        const [result] = await db.query(
            'INSERT INTO PLANT (category_id, name, species, price, stock_quantity, care_instructions, season) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [category_id, name, species, price, stock_quantity, care_instructions, season]
        );
        res.json({ message: 'Plant added!', plant_id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT update plant
router.put('/:id', async (req, res) => {
    try {
        const { name, species, price, stock_quantity, care_instructions, season } = req.body;
        await db.query(
            'UPDATE PLANT SET name=?, species=?, price=?, stock_quantity=?, care_instructions=?, season=? WHERE plant_id=?',
            [name, species, price, stock_quantity, care_instructions, season, req.params.id]
        );
        res.json({ message: 'Plant updated!' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE plant
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM PLANT WHERE plant_id = ?', [req.params.id]);
        res.json({ message: 'Plant deleted!' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;