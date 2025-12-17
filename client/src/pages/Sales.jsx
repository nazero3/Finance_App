import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { salesAPI } from '../services/api';
import { formatCurrency, CURRENCIES } from '../utils/currency';
import { useLanguage } from '../context/LanguageContext';

const PRODUCT_TYPES = [
  'Household Centrifugal Fan',
  'Industrial Centrifugal Fan',
  'Axial Fan',
  'Exhaust Fan',
  'Ventilation System',
  'Accessories',
  'Installation Service',
  'Other'
];

const PAYMENT_METHODS = [
  'Cash',
  'Credit Card',
  'Debit Card',
  'Bank Transfer',
  'Check',
  'Other'
];

export default function Sales() {
  const { t } = useLanguage();
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSale, setEditingSale] = useState(null);
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    customer_name: '',
    product_type: '',
    product_description: '',
    quantity: 1,
    unit_price: '',
    total_amount: '',
    currency: 'USD',
    payment_method: '',
    notes: ''
  });

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    try {
      setLoading(true);
      const response = await salesAPI.getAll();
      setSales(response.data);
    } catch (error) {
      console.error('Error loading sales:', error);
      alert(t('sales.errorLoading'));
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (quantity, unitPrice) => {
    const qty = parseFloat(quantity) || 0;
    const price = parseFloat(unitPrice) || 0;
    return (qty * price).toFixed(2);
  };

  const handleQuantityOrPriceChange = (field, value) => {
    const newFormData = { ...formData, [field]: value };
    if (field === 'quantity' || field === 'unit_price') {
      newFormData.total_amount = calculateTotal(
        field === 'quantity' ? value : newFormData.quantity,
        field === 'unit_price' ? value : newFormData.unit_price
      );
    }
    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSale) {
        await salesAPI.update(editingSale.id, formData);
      } else {
        await salesAPI.create(formData);
      }
      resetForm();
      loadSales();
    } catch (error) {
      console.error('Error saving sale:', error);
      alert(t('sales.errorSaving'));
    }
  };

  const handleEdit = (sale) => {
    setEditingSale(sale);
    setFormData({
      date: sale.date,
      customer_name: sale.customer_name || '',
      product_type: sale.product_type,
      product_description: sale.product_description || '',
      quantity: sale.quantity || 1,
      unit_price: sale.unit_price,
      total_amount: sale.total_amount,
      currency: sale.currency || 'USD',
      payment_method: sale.payment_method || '',
      notes: sale.notes || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('sales.deleteConfirm'))) {
      return;
    }
    try {
      await salesAPI.delete(id);
      loadSales();
    } catch (error) {
      console.error('Error deleting sale:', error);
      alert(t('sales.errorDeleting'));
    }
  };

  const resetForm = () => {
    setFormData({
      date: format(new Date(), 'yyyy-MM-dd'),
      customer_name: '',
      product_type: '',
      product_description: '',
      quantity: 1,
      unit_price: '',
      total_amount: '',
      currency: 'USD',
      payment_method: '',
      notes: ''
    });
    setEditingSale(null);
    setShowForm(false);
  };

  // Calculate totals by currency
  const salesByCurrency = sales.reduce((acc, s) => {
    const currency = s.currency || 'USD';
    if (!acc[currency]) {
      acc[currency] = 0;
    }
    acc[currency] += parseFloat(s.total_amount || 0);
    return acc;
  }, {});

  return (
    <div className="px-4 py-6">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">{t('sales.title')}</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          {showForm ? t('sales.cancel') : `+ ${t('sales.addSale')}`}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">
            {editingSale ? t('sales.editSale') : t('sales.newSale')}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.date')} *
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.customerName')}
                </label>
                <input
                  type="text"
                  value={formData.customer_name}
                  onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder={t('sales.optional')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.productType')} *
                </label>
                <select
                  required
                  value={formData.product_type}
                  onChange={(e) => setFormData({ ...formData, product_type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">{t('sales.selectProductType')}</option>
                  {PRODUCT_TYPES.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.productDescription')}
                </label>
                <input
                  type="text"
                  value={formData.product_description}
                  onChange={(e) => setFormData({ ...formData, product_description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder={t('sales.modelSizeSpecs')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.quantity')} *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formData.quantity}
                  onChange={(e) => handleQuantityOrPriceChange('quantity', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.currency')} *
                </label>
                <select
                  required
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="USD">USD ($)</option>
                  <option value="SYP">SYP (SYP)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.unitPrice')} *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.unit_price}
                  onChange={(e) => handleQuantityOrPriceChange('unit_price', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder={t('sales.priceInCurrency', { currency: formData.currency })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.totalAmount')} *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.total_amount}
                  onChange={(e) => setFormData({ ...formData, total_amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-50"
                  readOnly
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formatCurrency(formData.total_amount || 0, formData.currency)}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.paymentMethod')}
                </label>
                <select
                  value={formData.payment_method}
                  onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">{t('sales.selectPaymentMethod')}</option>
                  {PAYMENT_METHODS.map(method => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('sales.notes')}
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  rows="3"
                  placeholder={t('sales.additionalNotes')}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                {editingSale ? t('sales.update') : t('sales.add')} {t('sales.title').slice(0, -1)}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
              >
                {t('sales.cancel')}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold mb-2">{t('sales.totalSales')}</h3>
        <div className="space-y-2">
          {Object.keys(salesByCurrency).length === 0 ? (
            <p className="text-3xl font-bold text-green-600">{formatCurrency(0)}</p>
          ) : (
            Object.entries(salesByCurrency).map(([currency, total]) => (
              <p key={currency} className="text-2xl font-bold text-green-600">
                {formatCurrency(total, currency)}
              </p>
            ))
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">{t('sales.loading')}</div>
      ) : sales.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {t('sales.noSales')}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.date')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.customer')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.productType')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.qty')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.currency')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.unitPrice')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.totalAmount')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.paymentMethod')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('sales.actions')}</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sales.map((sale) => (
                  <tr key={sale.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {format(new Date(sale.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {sale.customer_name || '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="font-medium">{sale.product_type}</div>
                      {sale.product_description && (
                        <div className="text-xs text-gray-500">{sale.product_description}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {sale.quantity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {sale.currency || 'USD'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatCurrency(sale.unit_price, sale.currency || 'USD')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                      {formatCurrency(sale.total_amount, sale.currency || 'USD')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {sale.payment_method || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(sale)}
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        {t('sales.edit')}
                      </button>
                      <button
                        onClick={() => handleDelete(sale.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        {t('sales.delete')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

