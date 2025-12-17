import express from 'express';
import cors from 'cors';
import { initDatabase } from './database.js';
import expenseRoutes from './routes/expenses.js';
import salesRoutes from './routes/sales.js';
import analyticsRoutes from './routes/analytics.js';
import aiRoutes from './routes/ai.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname,'..', '.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Initialize database
initDatabase();

// Routes
app.use('/api/expenses', expenseRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// #region agent log
fetch('http://127.0.0.1:7242/ingest/3b510cea-ad82-43e6-b43c-5a754aef9e0e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'server/index.js:37',message:'Attempting to start server',data:{port:PORT},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion

app.listen(PORT, () => {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/3b510cea-ad82-43e6-b43c-5a754aef9e0e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'server/index.js:40',message:'Server started successfully',data:{port:PORT},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
  // #endregion
  console.log(`Server running on http://localhost:${PORT}`);
  const cursorKey = process.env.CURSOR_API_KEY || '';
  const openaiKey = process.env.OPENAI_API_KEY || '';
  const apiKey = cursorKey || openaiKey;
  
  if (apiKey) {
    const keyType = apiKey.startsWith('key_') ? 'CURSOR' : (apiKey.startsWith('sk-') ? 'OPENAI' : 'UNKNOWN');
    console.log(`API Key loaded: ${keyType} (${apiKey.substring(0, 10)}...)`);
  } else {
    console.log('⚠️  No API key found. AI recommendations will not work.');
    console.log('   Set CURSOR_API_KEY or OPENAI_API_KEY in your .env file');
  }
}).on('error', (err) => {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/3b510cea-ad82-43e6-b43c-5a754aef9e0e',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'server/index.js:45',message:'Server listen error',data:{error:err.message,code:err.code,port:PORT},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
  // #endregion
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${PORT} is already in use!`);
    console.error('\nTo fix this, run one of these commands in PowerShell:');
    console.error(`\n1. Find and kill the process using port ${PORT}:`);
    console.error(`   netstat -ano | findstr :${PORT}`);
    console.error(`   taskkill /PID <PID_NUMBER> /F`);
    console.error(`\n2. Or use this one-liner to kill the process:`);
    console.error(`   Get-NetTCPConnection -LocalPort ${PORT} | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force }`);
    console.error(`\n3. Or change the port in your .env file: PORT=3002`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});

