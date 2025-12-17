import { useState } from 'react';
import { aiAPI } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency } from '../utils/currency';

export default function AIRecommendations() {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [timeframe, setTimeframe] = useState(30);
  const [error, setError] = useState(null);

  const handleGetRecommendations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await aiAPI.getRecommendations(timeframe, language);
      setRecommendations(response.data);
    } catch (err) {
      console.error('Error getting recommendations:', err);
      setError(err.response?.data?.error || t('ai.errorHint'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('ai.title')}</h2>
        <p className="text-gray-600">
          {t('ai.description')}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('ai.analyzeLast')}
            </label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value={7}>{t('ai.days7')}</option>
              <option value={30}>{t('ai.days30')}</option>
              <option value={90}>{t('ai.days90')}</option>
              <option value={365}>{t('ai.year1')}</option>
            </select>
          </div>
          <button
            onClick={handleGetRecommendations}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? t('ai.analyzing') : t('ai.getRecommendations')}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <h3 className="text-red-800 font-semibold mb-2">{t('ai.error')}</h3>
          <p className="text-red-600">{error}</p>
          <p className="text-sm text-red-500 mt-2">
            {t('ai.errorHint')}
          </p>
        </div>
      )}

      {loading && (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">{t('ai.analyzing')}</p>
        </div>
      )}

      {recommendations && !loading && (
        <div className="space-y-6">
          {/* Financial Context */}
          <div className="bg-blue-50 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">{t('ai.financialSummary')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-blue-700">{t('ai.totalExpenses')}</p>
                <p className="text-xl font-bold text-blue-900">
                  {formatCurrency(recommendations.context.totalExpenses)}
                </p>
              </div>
              <div>
                <p className="text-sm text-blue-700">{t('ai.totalSales')}</p>
                <p className="text-xl font-bold text-blue-900">
                  {formatCurrency(recommendations.context.totalSales)}
                </p>
              </div>
              <div>
                <p className="text-sm text-blue-700">{t('ai.netProfit')}</p>
                <p className={`text-xl font-bold ${
                  recommendations.context.netProfit >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(recommendations.context.netProfit)}
                </p>
              </div>
              <div>
                <p className="text-sm text-blue-700">{t('ai.avgDailySales')}</p>
                <p className="text-xl font-bold text-blue-900">
                  {formatCurrency(recommendations.context.averageDailySales)}
                </p>
              </div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('ai.recommendations')}</h3>
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {recommendations.recommendations}
              </div>
            </div>
          </div>
        </div>
      )}

      {!recommendations && !loading && !error && (
        <div className="bg-gray-50 rounded-lg shadow p-12 text-center">
          <div className="text-6xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('ai.readyToGet')}</h3>
          <p className="text-gray-600 mb-6">
            {t('ai.readyDescription')}
          </p>
        </div>
      )}
    </div>
  );
}

