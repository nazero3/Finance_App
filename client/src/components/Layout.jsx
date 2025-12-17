import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Layout({ children }) {
  const location = useLocation();
  const { t, language, changeLanguage, isRTL } = useLanguage();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <nav className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between h-16 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="flex">
              <div className={`flex-shrink-0 flex items-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
                <h1 className="text-xl font-bold">💰 {t('nav.financeApp')}</h1>
                <span className={`text-sm opacity-75 ${isRTL ? 'mr-2' : 'ml-2'}`}>
                  {t('nav.shopName')}
                </span>
              </div>
              <div className={`hidden sm:flex ${isRTL ? 'sm:mr-6 sm:space-x-reverse sm:space-x-8' : 'sm:ml-6 sm:space-x-8'}`}>
                <Link
                  to="/"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive('/') 
                      ? 'border-white' 
                      : 'border-transparent text-blue-100 hover:border-blue-300 hover:text-white'
                  }`}
                >
                  {t('nav.dashboard')}
                </Link>
                <Link
                  to="/expenses"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive('/expenses') 
                      ? 'border-white' 
                      : 'border-transparent text-blue-100 hover:border-blue-300 hover:text-white'
                  }`}
                >
                  {t('nav.expenses')}
                </Link>
                <Link
                  to="/sales"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive('/sales') 
                      ? 'border-white' 
                      : 'border-transparent text-blue-100 hover:border-blue-300 hover:text-white'
                  }`}
                >
                  {t('nav.sales')}
                </Link>
                <Link
                  to="/ai-recommendations"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive('/ai-recommendations') 
                      ? 'border-white' 
                      : 'border-transparent text-blue-100 hover:border-blue-300 hover:text-white'
                  }`}
                >
                  {t('nav.aiRecommendations')}
                </Link>
              </div>
            </div>
            <div className={`flex items-center ${isRTL ? 'mr-4' : 'ml-4'}`}>
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-blue-700 text-white px-3 py-1 rounded border border-blue-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </select>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}

