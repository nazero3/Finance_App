import express from 'express';
import { dbAll, dbGet } from '../database.js';

const router = express.Router();

// Get financial summary
router.get('/summary', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let dateFilter = '';
    const params = [];

    if (startDate && endDate) {
      dateFilter = 'WHERE date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    // Total expenses by currency
    const expensesByCurrency = await dbAll(
      `SELECT currency, SUM(amount) as total 
       FROM expenses ${dateFilter} 
       GROUP BY currency`,
      params
    );
    const totalExpenses = expensesByCurrency.reduce((sum, e) => sum + (e.total || 0), 0);

    // Total sales by currency
    const salesByCurrency = await dbAll(
      `SELECT currency, SUM(total_amount) as total 
       FROM sales ${dateFilter} 
       GROUP BY currency`,
      params
    );
    const totalSales = salesByCurrency.reduce((sum, s) => sum + (s.total || 0), 0);

    // Net profit (note: this is a simple sum, doesn't account for currency conversion)
    const netProfit = totalSales - totalExpenses;

    // Expense by category
    const expensesByCategory = await dbAll(
      `SELECT category, SUM(amount) as total 
       FROM expenses ${dateFilter} 
       GROUP BY category 
       ORDER BY total DESC`,
      params
    );

    // Sales by product type
    const salesByProduct = await dbAll(
      `SELECT product_type, SUM(total_amount) as total, SUM(quantity) as total_quantity
       FROM sales ${dateFilter} 
       GROUP BY product_type 
       ORDER BY total DESC`,
      params
    );

    // Daily breakdown
    const dailyBreakdown = await dbAll(
      `SELECT 
        date,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expenses,
        COALESCE(SUM(CASE WHEN type = 'sale' THEN amount ELSE 0 END), 0) as sales
       FROM (
         SELECT date, amount, 'expense' as type FROM expenses ${dateFilter}
         UNION ALL
         SELECT date, total_amount as amount, 'sale' as type FROM sales ${dateFilter}
       )
       GROUP BY date
       ORDER BY date DESC
       LIMIT 30`,
      params.length > 0 ? [...params, ...params] : []
    );

    res.json({
      totalExpenses,
      totalSales,
      netProfit,
      expensesByCategory,
      salesByProduct,
      dailyBreakdown,
      expensesByCurrency,
      salesByCurrency
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get monthly trends
router.get('/trends', async (req, res) => {
  try {
    const monthlyExpenses = await dbAll(
      `SELECT 
        strftime('%Y-%m', date) as month,
        SUM(amount) as total
       FROM expenses
       GROUP BY month
       ORDER BY month DESC
       LIMIT 12`
    );

    const monthlySales = await dbAll(
      `SELECT 
        strftime('%Y-%m', date) as month,
        SUM(total_amount) as total
       FROM sales
       GROUP BY month
       ORDER BY month DESC
       LIMIT 12`
    );

    res.json({
      monthlyExpenses,
      monthlySales
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

