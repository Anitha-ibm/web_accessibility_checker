# Quick Setup Guide

## Step-by-Step Instructions to Run the Application

### Prerequisites
- Node.js installed (v18 or higher)
- A Google Gemini API key

### Step 1: Get Your Gemini API Key
1. Visit https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### Step 2: Configure Backend
1. Open `accessibility-checker/server/.env`
2. Replace `your_gemini_api_key_here` with your actual API key:
   ```
   GEMINI_API_KEY=AIzaSy...your_actual_key_here
   ```
3. Save the file

### Step 3: Install Backend Dependencies
Open a terminal and run:
```bash
cd accessibility-checker/server
npm install
```

Wait for installation to complete (may take 2-3 minutes, especially for Puppeteer).

### Step 4: Install Frontend Dependencies
Open a NEW terminal and run:
```bash
cd accessibility-checker/client
npm install
```

### Step 5: Start the Backend Server
In the first terminal (from server directory):
```bash
npm start
```

You should see:
```
🚀 Accessibility Checker API running on http://localhost:3001
```

### Step 6: Start the Frontend Server
In the second terminal (from client directory):
```bash
npm run dev
```

You should see:
```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

### Step 7: Open in Browser
The application should automatically open in your browser at `http://localhost:3000`

If not, manually navigate to: **http://localhost:3000**

## Testing the Application

1. Enter a URL in the input field (try: `https://example.com`)
2. Click the "Check" button
3. Wait for the analysis to complete (10-30 seconds)
4. Review the accessibility issues found
5. Expand issues to see AI suggestions and fixed code

## Common Issues & Solutions

### Issue: "Backend server is not responding"
**Solution**: Make sure the backend server is running on port 3001
- Check Terminal 1 for any errors
- Restart the backend: `npm start`

### Issue: "GEMINI_API_KEY is not set"
**Solution**: 
- Open `server/.env`
- Add your actual API key
- Restart the backend server

### Issue: Puppeteer installation fails
**Solution** (Windows):
```bash
npm install --global windows-build-tools
cd server
npm install
```

### Issue: Port 3000 or 3001 already in use
**Solution**: 
- Kill the process using the port
- Or change the port in configuration files

## What to Expect

### First Run
- Backend may take 30-60 seconds to start (Puppeteer initialization)
- First scan may be slower as Puppeteer downloads Chromium

### Typical Scan Time
- Simple pages: 10-15 seconds
- Complex pages: 20-30 seconds
- Very large pages: 30-60 seconds

### Results
You'll see:
- Total issues count
- Issues categorized by type (Alt Text, Contrast, Labels, Keyboard)
- AI-powered suggestions for each issue
- Before/after code snippets
- Corrected HTML at the bottom

## Tips for Best Results

1. **Use Full URLs**: Include `http://` or `https://`
2. **Try Different Sites**: Some sites block automated scraping
3. **Start Simple**: Test with `https://example.com` first
4. **Check Console**: Look for errors in browser DevTools if issues occur

## Need Help?

Check the main README.md for:
- Detailed documentation
- API endpoints
- Project structure
- Troubleshooting guide

---

Happy accessibility testing! 🎉