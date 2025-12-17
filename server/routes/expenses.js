import express from 'express';
import { dbRun, dbAll, dbGet } from '../database.js';

const router = express.Router();

// Get all expenses
router.get('/', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let sql = 'SELECT * FROM expenses';
    const params = [];

    if (startDate && endDate) {
      sql += ' WHERE date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    sql += ' ORDER BY date DESC, created_at DESC';
    const expenses = await dbAll(sql, params);
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get expense by ID
router.get('/:id', async (req, res) => {
  try {
    const expense = await dbGet('SELECT * FROM expenses WHERE id = ?', [req.params.id]);
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.json(expense);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create expense
router.post('/', async (req, res) => {
  try {
    const { date, category, description, amount, currency } = req.body;
    
    if (!date || !category || !amount) {
      return res.status(400).json({ error: 'Date, category, and amount are required' });
    }

    const result = await dbRun(
      'INSERT INTO expenses (date, category, description, amount, currency) VALUES (?, ?, ?, ?, ?)',
      [date, category, description || '', amount, currency || 'USD']
    );

    const expense = await dbGet('SELECT * FROM expenses WHERE id = ?', [result.id]);
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update expense
router.put('/:id', async (req, res) => {
  try {
    const { date, category, description, amount, currency } = req.body;
    
    await dbRun(
      'UPDATE expenses SET date = ?, category = ?, description = ?, amount = ?, currency = ? WHERE id = ?',
      [date, category, description || '', amount, currency || 'USD', req.params.id]
    );

    const expense = await dbGet('SELECT * FROM expenses WHERE id = ?', [req.params.id]);
    res.json(expense);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete expense
router.delete('/:id', async (req, res) => {
  try {
    await dbRun('DELETE FROM expenses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

