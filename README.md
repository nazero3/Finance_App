# Finance App - Centrifugal Fan Shop

A comprehensive finance management application for tracking daily expenses and sales, with AI-powered financial recommendations.

## Features

- **Daily Expense Tracking**: Record and manage daily business expenses with categories
- **Sales Management**: Track sales with product details, customer information, and payment methods
- **Financial Dashboard**: Visual analytics with charts and summaries
- **AI Recommendations**: Get AI-powered financial insights and recommendations tailored for your centrifugal fan shop

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: SQLite
- **AI**: OpenAI API (GPT-4o-mini)

## Setup Instructions

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..
```

Or use the convenience script:
```bash
npm run install:all
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

**Option 1: Using Cursor API (Recommended if you have Cursor subscription)**
```env
PORT=3001
CURSOR_API_KEY=your_cursor_api_key_here
CURSOR_API_BASE_URL=https://api.cursor.com/v1  # Or your Cursor API endpoint
```

**Option 2: Using OpenAI API**
```env
PORT=3001
OPENAI_API_KEY=your_openai_api_key_here
```

**Note**: 
- If you have a Cursor subscription, use `CURSOR_API_KEY` to avoid quota limits
- If using OpenAI directly, you can get an API key from [OpenAI](https://platform.openai.com/api-keys)
- The app will work without an API key, but AI recommendations won't be available

### 3. Run the Application

```bash
# Run both server and client concurrently
npm run dev
```

This will start:
- Backend server on `http://localhost:3001`
- Frontend app on `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
FinanceApp/
├── server/
│   ├── index.js           # Express server entry point
│   ├── database.js        # SQLite database setup
│   ├── routes/
│   │   ├── expenses.js    # Expense API routes
│   │   ├── sales.js       # Sales API routes
│   │   ├── analytics.js   # Analytics API routes
│   │   └── ai.js          # AI recommendations API
│   └── finance.db         # SQLite database (created automatically)
├── client/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service functions
│   │   └── App.jsx        # Main app component
│   └── package.json
└── package.json
```

## Usage

### Adding Expenses

1. Navigate to the "Expenses" page
2. Click "+ Add Expense"
3. Fill in the date, category, amount, and optional description
4. Save the expense

### Adding Sales

1. Navigate to the "Sales" page
2. Click "+ Add Sale"
3. Fill in product details, quantity, prices, and customer information
4. The total amount is calculated automatically
5. Save the sale

### Viewing Dashboard

The dashboard shows:
- Total sales, expenses, and net profit
- Daily breakdown charts
- Expenses by category (pie chart)
- Sales by product type (bar chart)

### AI Recommendations

1. Navigate to "AI Recommendations"
2. Select the time period to analyze
3. Click "Get Recommendations"
4. Review AI-generated insights and recommendations

## Database

The app uses SQLite for data storage. The database file (`finance.db`) is created automatically in the `server/` directory on first run.

## Production Build

To build for production:

```bash
npm run build
```

The built files will be in `client/dist/`.

## License

MIT

