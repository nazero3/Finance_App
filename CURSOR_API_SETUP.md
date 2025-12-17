# Setting Up Cursor API

If you have a Cursor subscription and want to use Cursor's API instead of OpenAI (to avoid quota limits), follow these steps:

## Step 1: Get Your Cursor API Key

1. Open Cursor IDE
2. Go to Settings/Preferences
3. Look for "API" or "Developer" settings
4. Find your API key or generate a new one
5. Copy the API key

## Step 2: Find Cursor API Endpoint

Cursor's API endpoint is typically:
- `https://api.cursor.com/v1` (standard endpoint)
- Or check Cursor's documentation for the latest endpoint

If you're unsure, you can:
- Check Cursor's official documentation
- Contact Cursor support
- Try the standard endpoint above

## Step 3: Update Your .env File

Add these lines to your `.env` file in the root directory:

```env
CURSOR_API_KEY=your_cursor_api_key_here
CURSOR_API_BASE_URL=https://api.cursor.com/v1
```

**Important**: 
- Remove or comment out `OPENAI_API_KEY` if you're using Cursor API
- The app will prioritize `CURSOR_API_KEY` over `OPENAI_API_KEY` if both are set

## Step 4: Restart the Server

After updating your `.env` file:
1. Stop the server (Ctrl+C)
2. Run `npm run dev` again

## Troubleshooting

If you get errors:
1. **Invalid API key**: Check that your Cursor API key is correct
2. **Cannot connect**: Verify the `CURSOR_API_BASE_URL` is correct
3. **Quota exceeded**: Check your Cursor subscription status

## Alternative: Use OpenAI-Compatible Services

If Cursor doesn't provide a public API, you can use other OpenAI-compatible services:
- Anthropic Claude (via compatible endpoint)
- Local LLM services
- Other OpenAI-compatible APIs

Just set:
```env
OPENAI_API_KEY=your_key_here
OPENAI_API_BASE_URL=https://your-service-endpoint.com/v1
```


