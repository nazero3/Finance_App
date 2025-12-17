import { useState, useEffect } from 'react';
import { format, subDays } from 'date-fns';
import { analyticsAPI } from '../services/api';
import { formatCurrency } from '../utils/currency';
import { useLanguage } from '../context/LanguageContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export default function Dashboard() {
  const { t } = useLanguage();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState(30);

  useEffect(() => {
    loadSummary();
  }, [dateRange]);

  const loadSummary = async () => {
    try {
      setLoading(true);
      const endDate = format(new Date(), 'yyyy-MM-dd');
      const startDate = format(subDays(new Date(), dateRange), 'yyyy-MM-dd');
      const response = await analyticsAPI.getSummary(startDate, endDate);
      setSummary(response.data);
    } catch (error) {
      console.error('Error loading summary:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">{t('dashboard.loading')}</div>
      </div>
    );
  }

  if (!summary) {
    return <div className="text-center text-red-500">{t('dashboard.errorLoading')}</div>;
  }

  const profitColor = summary.netProfit >= 0 ? 'text-green-600' : 'text-red-600';

  return (
    <div className="px-4 py-6">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">{t('dashboard.title')}</h2>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(Number(e.target.value))}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value={7}>{t('dashboard.last7Days')}</option>
          <option value={30}>{t('dashboard.last30Days')}</option>
          <option value={90}>{t('dashboard.last90Days')}</option>
          <option value={365}>{t('dashboard.lastYear')}</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">{t('dashboard.totalSales')}</h3>
          {summary.salesByCurrency && summary.salesByCurrency.length > 0 ? (
            <div className="space-y-1">
              {summary.salesByCurrency.map((item) => (
                <p key={item.currency} className="text-2xl font-bold text-green-600">
                  {formatCurrency(item.total || 0, item.currency || 'USD')}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-3xl font-bold text-green-600">
              {formatCurrency(summary.totalSales)}
            </p>
          )}
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">{t('dashboard.totalExpenses')}</h3>
          {summary.expensesByCurrency && summary.expensesByCurrency.length > 0 ? (
            <div className="space-y-1">
              {summary.expensesByCurrency.map((item) => (
                <p key={item.currency} className="text-2xl font-bold text-red-600">
                  {formatCurrency(item.total || 0, item.currency || 'USD')}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-3xl font-bold text-red-600">
              {formatCurrency(summary.totalExpenses)}
            </p>
          )}
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">{t('dashboard.netProfit')}</h3>
          <p className={`text-3xl font-bold ${profitColor}`}>
            {formatCurrency(summary.netProfit)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {t('dashboard.noteMixedCurrencies')}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Daily Breakdown */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">{t('dashboard.dailyBreakdown')}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={summary.dailyBreakdown}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#10b981" name="Sales" />
              <Line type="monotone" dataKey="expenses" stroke="#ef4444" name="Expenses" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Expenses by Category */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">{t('dashboard.expensesByCategory')}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={summary.expensesByCategory.map(entry => ({
                  ...entry,
                  translatedCategory: t(`expenses.categories.${entry.category}`) || entry.category
                }))}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ translatedCategory, total }) => `${translatedCategory}: ${formatCurrency(total)}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="total"
              >
                {summary.expensesByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales by Product */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">{t('dashboard.salesByProduct')}</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={summary.salesByProduct}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="product_type" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="total" fill="#3b82f6" name="Total Sales ($)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

