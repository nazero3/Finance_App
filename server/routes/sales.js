import express from 'express';
import { dbRun, dbAll, dbGet } from '../database.js';

const router = express.Router();

// Get all sales
router.get('/', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let sql = 'SELECT * FROM sales';
    const params = [];

    if (startDate && endDate) {
      sql += ' WHERE date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    sql += ' ORDER BY date DESC, created_at DESC';
    const sales = await dbAll(sql, params);
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get sale by ID
router.get('/:id', async (req, res) => {
  try {
    const sale = await dbGet('SELECT * FROM sales WHERE id = ?', [req.params.id]);
    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }
    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create sale
router.post('/', async (req, res) => {
  try {
    const { 
      date, 
      customer_name, 
      product_type, 
      product_description, 
      quantity, 
      unit_price, 
      total_amount,
      currency,
      payment_method,
      notes 
    } = req.body;
    
    if (!date || !product_type || !unit_price || !total_amount) {
      return res.status(400).json({ 
        error: 'Date, product_type, unit_price, and total_amount are required' 
      });
    }

    const result = await dbRun(
      `INSERT INTO sales (
        date, customer_name, product_type, product_description, 
        quantity, unit_price, total_amount, currency, payment_method, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        date, 
        customer_name || '', 
        product_type, 
        product_description || '', 
        quantity || 1, 
        unit_price, 
        total_amount,
        currency || 'USD',
        payment_method || '',
        notes || ''
      ]
    );

    const sale = await dbGet('SELECT * FROM sales WHERE id = ?', [result.id]);
    res.status(201).json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update sale
router.put('/:id', async (req, res) => {
  try {
    const { 
      date, 
      customer_name, 
      product_type, 
      product_description, 
      quantity, 
      unit_price, 
      total_amount,
      currency,
      payment_method,
      notes 
    } = req.body;
    
    await dbRun(
      `UPDATE sales SET 
        date = ?, customer_name = ?, product_type = ?, product_description = ?, 
        quantity = ?, unit_price = ?, total_amount = ?, currency = ?, payment_method = ?, notes = ?
      WHERE id = ?`,
      [
        date, customer_name || '', product_type, product_description || '', 
        quantity || 1, unit_price, total_amount, currency || 'USD', payment_method || '', notes || '',
        req.params.id
      ]
    );

    const sale = await dbGet('SELECT * FROM sales WHERE id = ?', [req.params.id]);
    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete sale
router.delete('/:id', async (req, res) => {
  try {
    await dbRun('DELETE FROM sales WHERE id = ?', [req.params.id]);
    res.json({ message: 'Sale deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

