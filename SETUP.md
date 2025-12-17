# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm run install:all
```

This installs dependencies for both the root project and the client.

## Step 2: Create .env File

Create a `.env` file in the root directory with:

```
PORT=3001
OPENAI_API_KEY=your_openai_api_key_here
```

**Note**: The app works without the OpenAI API key, but AI recommendations won't be available. Get your API key from https://platform.openai.com/api-keys

## Step 3: Run the App

```bash
npm run dev
```

This starts both the backend (port 3001) and frontend (port 3000).

## Step 4: Open in Browser

Navigate to: http://localhost:3000

## That's it!

Start adding your expenses and sales. The database will be created automatically on first run.

