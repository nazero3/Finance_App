import express from 'express';
import OpenAI from 'openai';
import { dbAll, dbGet } from '../database.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from root directory
dotenv.config({ path: path.join(__dirname, '..', '..', '.env') });

const router = express.Router();

// Support both OpenAI and Cursor API
// Auto-detect Cursor keys (start with "key_") vs OpenAI keys (start with "sk-")
const cursorApiKey = process.env.CURSOR_API_KEY || '';
const openaiApiKey = process.env.OPENAI_API_KEY || '';
let apiKey = cursorApiKey || openaiApiKey;

// Auto-detect if it's a Cursor key (starts with "key_") or OpenAI key (starts with "sk-")
const isCursorKey = apiKey && apiKey.startsWith('key_');
const isOpenAIKey = apiKey && apiKey.startsWith('sk-');

// Set base URL - Cursor API endpoint or OpenAI default
let apiBaseURL = process.env.CURSOR_API_BASE_URL || process.env.OPENAI_API_BASE_URL;

// If we detect a Cursor key but no base URL is set, try to use Cursor's endpoint
if (isCursorKey && !apiBaseURL) {
  // Cursor's API endpoint (update this if you know the correct endpoint)
  apiBaseURL = 'https://api.cursor.com/v1';
  console.log('⚠️  Detected Cursor API key. Using Cursor API endpoint.');
  console.log('   If this doesn\'t work, set CURSOR_API_BASE_URL in your .env file with the correct endpoint.');
}

// #region agent log
fetch('http://127.0.0.1:7242/ingest/3b510cea-ad82-43e6-b43c-5a754aef9e0e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'server/routes/ai.js:25',message:'API configuration',data:{hasCursorKey:!!cursorApiKey,hasOpenAIKey:!!openaiApiKey,hasApiKey:!!apiKey,apiKeyPrefix:apiKey?apiKey.substring(0,10):'none',isCursorKey,isOpenAIKey,hasBaseURL:!!apiBaseURL,baseURL:apiBaseURL},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
// #endregion

const openai = new OpenAI({
  apiKey: apiKey,
  baseURL: apiBaseURL, // Will be undefined for standard OpenAI, or set to Cursor's endpoint
});

// Get AI financial recommendations
router.post('/recommendations', async (req, res) => {
  try {
    if (!apiKey) {
      return res.status(503).json({ 
        error: 'AI service not configured. Please set CURSOR_API_KEY or OPENAI_API_KEY in .env file',
        hint: 'For Cursor: Set CURSOR_API_KEY and optionally CURSOR_API_BASE_URL\nFor OpenAI: Set OPENAI_API_KEY'
      });
    }

    const { timeframe = '30', language = 'en' } = req.body;
    
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/3b510cea-ad82-43e6-b43c-5a754aef9e0e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'server/routes/ai.js:55',message:'AI recommendations request',data:{hasApiKey:!!apiKey,apiKeyLength:apiKey.length,apiBaseURL:apiBaseURL,timeframe,language},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
    // #endregion
    const days = parseInt(timeframe);
    const isArabic = language === 'ar';

    // Get financial data
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - days);
    
    const dateStr = startDate.toISOString().split('T')[0];
    const todayStr = today.toISOString().split('T')[0];

    // Get expenses
    const expenses = await dbAll(
      'SELECT * FROM expenses WHERE date BETWEEN ? AND ? ORDER BY date DESC',
      [dateStr, todayStr]
    );

    // Get sales
    const sales = await dbAll(
      'SELECT * FROM sales WHERE date BETWEEN ? AND ? ORDER BY date DESC',
      [dateStr, todayStr]
    );

    // Calculate summary
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalSales = sales.reduce((sum, s) => sum + s.total_amount, 0);
    const netProfit = totalSales - totalExpenses;

    // Expenses by category
    const expensesByCategory = {};
    expenses.forEach(e => {
      expensesByCategory[e.category] = (expensesByCategory[e.category] || 0) + e.amount;
    });

    // Sales by product
    const salesByProduct = {};
    sales.forEach(s => {
      salesByProduct[s.product_type] = (salesByProduct[s.product_type] || 0) + s.total_amount;
    });

    // Prepare context for AI
    const context = {
      businessType: 'Centrifugal fan shop (household and industrial)',
      timeframe: `${days} days`,
      totalExpenses,
      totalSales,
      netProfit,
      expensesByCategory,
      salesByProduct,
      expenseCount: expenses.length,
      salesCount: sales.length,
      averageDailyExpenses: totalExpenses / days,
      averageDailySales: totalSales / days
    };

    const systemMessage = isArabic 
      ? 'أنت مستشار مالي خبير ومالك متجر متخصص في المراوح الطاردة المركزية للأغراض المنزلية والصناعية. قدم نصائح عملية وقابلة للتطبيق.'
      : 'You are an expert financial advisor and shop owner with deep knowledge of centrifugal fan retail business (household and industrial). Provide practical, actionable advice.';

    const prompt = isArabic
      ? `أنت مستشار مالي خبير ومالك متجر متخصص في المراوح الطاردة المركزية للأغراض المنزلية والصناعية.

حلل البيانات المالية التالية وقدم توصيات قابلة للتطبيق:

نوع العمل: ${context.businessType}
الفترة الزمنية: آخر ${context.timeframe}
إجمالي المصروفات: $${context.totalExpenses.toFixed(2)}
إجمالي المبيعات: $${context.totalSales.toFixed(2)}
صافي الربح: $${context.netProfit.toFixed(2)}
متوسط المصروفات اليومية: $${context.averageDailyExpenses.toFixed(2)}
متوسط المبيعات اليومية: $${context.averageDailySales.toFixed(2)}

المصروفات حسب الفئة:
${Object.entries(context.expensesByCategory).map(([cat, amt]) => `- ${cat}: $${amt.toFixed(2)}`).join('\n')}

المبيعات حسب نوع المنتج:
${Object.entries(context.salesByProduct).map(([prod, amt]) => `- ${prod}: $${amt.toFixed(2)}`).join('\n')}

قدم:
1. رؤى رئيسية حول الصحة المالية
2. توصيات محددة لتحسين التكاليف
3. فرص نمو المبيعات
4. اقتراحات إدارة المخزون (مع مراعاة منتجات المراوح الطاردة المركزية)
5. توصيات التدفق النقدي
6. أي علامات تحذيرية أو مخاوف

قم بتنسيق ردك بطريقة واضحة وقابلة للتطبيق مناسبة لمالك المتجر. اكتب باللغة العربية فقط.`
      : `You are a financial advisor and expert shop owner specializing in centrifugal fans for household and industrial applications. 

Analyze the following financial data and provide actionable recommendations:

Business: ${context.businessType}
Time Period: Last ${context.timeframe}
Total Expenses: $${context.totalExpenses.toFixed(2)}
Total Sales: $${context.totalSales.toFixed(2)}
Net Profit: $${context.netProfit.toFixed(2)}
Average Daily Expenses: $${context.averageDailyExpenses.toFixed(2)}
Average Daily Sales: $${context.averageDailySales.toFixed(2)}

Expenses by Category:
${Object.entries(context.expensesByCategory).map(([cat, amt]) => `- ${cat}: $${amt.toFixed(2)}`).join('\n')}

Sales by Product Type:
${Object.entries(context.salesByProduct).map(([prod, amt]) => `- ${prod}: $${amt.toFixed(2)}`).join('\n')}

Provide:
1. Key insights about the financial health
2. Specific recommendations for cost optimization
3. Sales growth opportunities
4. Inventory management suggestions (considering centrifugal fan products)
5. Cash flow recommendations
6. Any red flags or concerns

Format your response in a clear, actionable way suitable for a shop owner.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: systemMessage
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const recommendations = completion.choices[0].message.content;

    res.json({
      recommendations,
      context
    });
  } catch (error) {
    console.error('AI Error:', error);
    
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/3b510cea-ad82-43e6-b43c-5a754aef9e0e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'server/routes/ai.js:161',message:'AI API error caught',data:{errorMessage:error.message,errorCode:error.code,errorStatus:error.status,hasApiKey:!!process.env.OPENAI_API_KEY,apiKeyLength:process.env.OPENAI_API_KEY?.length||0},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    let errorMessage = error.message || 'Failed to generate recommendations';
    let hint = 'Make sure CURSOR_API_KEY or OPENAI_API_KEY is set in your .env file';
    
    // Check for specific API errors
    if (error.status === 401) {
      errorMessage = 'Invalid API key. Please check your API key in .env file';
      hint = apiBaseURL 
        ? 'Your Cursor API key may be incorrect. Check your Cursor account settings.'
        : 'Your API key may be incorrect or expired. Get a valid key from https://platform.openai.com/api-keys';
    } else if (error.status === 429) {
      errorMessage = 'Rate limit exceeded or quota exceeded';
      hint = apiBaseURL
        ? 'You have exceeded your Cursor API quota. Check your Cursor subscription limits.'
        : 'You have exceeded your API rate limit or quota. Consider upgrading your plan or using Cursor API.';
    } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      errorMessage = 'Cannot connect to AI API';
      hint = apiBaseURL
        ? `Cannot connect to Cursor API at ${apiBaseURL}. Check your CURSOR_API_BASE_URL setting.`
        : 'Check your internet connection and try again.';
    } else if (error.message?.includes('Invalid API key') || error.message?.includes('quota')) {
      errorMessage = 'Invalid API key or quota exceeded';
      hint = apiBaseURL
        ? 'Check your Cursor API key and subscription status.'
        : 'Your API key may be invalid or you\'ve exceeded your quota. Consider using Cursor API if you have a Cursor subscription.';
    }
    
    res.status(error.status || 500).json({ 
      error: errorMessage,
      hint: hint,
      details: process.env.NODE_ENV === 'development' ? {
        errorType: error.constructor.name,
        errorCode: error.code,
        errorStatus: error.status
      } : undefined
    });
  }
});

export default router;

