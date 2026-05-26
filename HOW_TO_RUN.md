# 🚀 How to Run the Accessibility Checker

## Quick Start (3 Steps)

### 1️⃣ Get Your API Key
Visit https://makersuite.google.com/app/apikey and get a free Gemini API key.

### 2️⃣ Configure the Backend
Open `server/.env` and add your API key:
```env
GEMINI_API_KEY=your_actual_api_key_here
```

### 3️⃣ Run the Application

**Terminal 1 - Backend:**
```bash
cd accessibility-checker/server
npm start
```

**Terminal 2 - Frontend:**
```bash
cd accessibility-checker/client
npm run dev
```

**Open Browser:** http://localhost:3000

---

## Detailed Instructions

### Prerequisites Check
Before starting, ensure you have:
- ✅ Node.js v18+ installed (`node --version`)
- ✅ npm installed (`npm --version`)
- ✅ Google Gemini API key

### Installation (One-Time Setup)

#### Backend Installation
```bash
# Navigate to server directory
cd accessibility-checker/server

# Install dependencies (takes 2-3 minutes)
npm install

# This will install:
# - Express.js (web server)
# - Puppeteer (web scraping - ~300MB)
# - Cheerio (HTML parsing)
# - Google Gemini AI SDK
# - Other dependencies
```

#### Frontend Installation
```bash
# Navigate to client directory
cd accessibility-checker/client

# Install dependencies (takes 1-2 minutes)
npm install

# This will install:
# - React 18
# - Vite (build tool)
# - Tailwind CSS
# - Axios (HTTP client)
# - Lucide React (icons)
```

### Configuration

#### Backend Configuration (`server/.env`)
```env
# Required: Your Google Gemini API Key
GEMINI_API_KEY=AIzaSy...your_key_here

# Optional: Change server port (default: 3001)
PORT=3001
```

#### Frontend Configuration (Optional)
If you changed the backend port, update `client/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:3001/api';
```

### Running the Application

#### Option 1: Two Separate Terminals (Recommended)

**Terminal 1 - Start Backend:**
```bash
cd accessibility-checker/server
npm start
```

Expected output:
```
🚀 Accessibility Checker API running on http://localhost:3001
📊 Health check: http://localhost:3001/api/health
🔍 Check endpoint: POST http://localhost:3001/api/check-accessibility
```

**Terminal 2 - Start Frontend:**
```bash
cd accessibility-checker/client
npm run dev
```

Expected output:
```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h + enter to show help
```

#### Option 2: Using PowerShell (Windows)

**Terminal 1:**
```powershell
cd accessibility-checker/server
npm start
```

**Terminal 2:**
```powershell
cd accessibility-checker/client
npm run dev
```

### Verifying the Setup

#### 1. Check Backend Health
Open browser and visit: http://localhost:3001/api/health

You should see:
```json
{
  "status": "ok",
  "message": "Accessibility Checker API is running"
}
```

#### 2. Check Frontend
The browser should automatically open to: http://localhost:3000

You should see the Accessibility Checker interface.

### Using the Application

1. **Enter a URL**
   - Type a complete URL (e.g., `https://example.com`)
   - Must include `http://` or `https://`

2. **Click "Check"**
   - The scan will start
   - You'll see a loading indicator
   - Wait 10-30 seconds for results

3. **Review Results**
   - See summary of issues found
   - Browse by category (Alt Text, Contrast, Labels, Keyboard)
   - Expand issues to see details

4. **View AI Suggestions**
   - Each issue has AI-powered fix suggestions
   - See before/after code
   - Copy fixed code with one click

5. **Get Corrected HTML**
   - Scroll to bottom for complete corrected HTML snippet
   - Copy and use in your project

### Testing with Example URLs

Try these URLs to test the application:

**Simple Test:**
```
https://example.com
```

**More Complex:**
```
https://www.w3.org
https://developer.mozilla.org
```

**Note:** Some websites may block automated scraping.

### Stopping the Application

**To stop the servers:**
- Press `Ctrl + C` in each terminal
- Or close the terminal windows

### Restarting

**To restart after stopping:**
1. No need to reinstall dependencies
2. Just run the start commands again:
   - Backend: `npm start` (in server directory)
   - Frontend: `npm run dev` (in client directory)

---

## Troubleshooting

### Backend Won't Start

**Error: "GEMINI_API_KEY is not set"**
```
Solution:
1. Open server/.env
2. Add your API key: GEMINI_API_KEY=your_key_here
3. Save the file
4. Restart the server
```

**Error: "Port 3001 is already in use"**
```
Solution:
1. Kill the process using port 3001
2. Or change PORT in server/.env
3. Update API_BASE_URL in client/src/services/api.js
```

**Error: Puppeteer installation failed**
```
Solution (Windows):
npm install --global windows-build-tools
cd server
npm install
```

### Frontend Won't Start

**Error: "Port 3000 is already in use"**
```
Solution:
1. Kill the process using port 3000
2. Or change port in client/vite.config.js
```

**Error: "Cannot find module"**
```
Solution:
cd client
npm install
```

### Application Issues

**Error: "No response from server"**
```
Solution:
1. Ensure backend is running (check Terminal 1)
2. Visit http://localhost:3001/api/health
3. Check for errors in backend terminal
```

**Error: "Failed to scrape webpage"**
```
Possible causes:
1. Invalid URL format
2. Website blocks automated access
3. Network connectivity issues
4. Website requires authentication

Solution:
- Try a different URL
- Ensure URL includes http:// or https://
- Test with https://example.com first
```

**Slow Performance**
```
Normal behavior:
- First run: 30-60 seconds (Puppeteer initialization)
- Subsequent runs: 10-30 seconds per scan
- Large pages: May take longer

If consistently slow:
- Check internet connection
- Restart both servers
- Clear browser cache
```

---

## Development Mode vs Production

### Current Setup (Development)
- Backend: `npm start` (runs with Node.js)
- Frontend: `npm run dev` (Vite dev server with hot reload)
- Best for: Testing and development

### For Production (Future)
```bash
# Build frontend
cd client
npm run build

# Serve built files
npm run preview
```

---

## System Requirements

### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.15+, Linux
- **RAM**: 4GB (8GB recommended)
- **Disk Space**: 1GB free space
- **Node.js**: v18.0.0 or higher
- **Internet**: Required for API calls and web scraping

### Browser Compatibility
- Chrome/Edge: ✅ Recommended
- Firefox: ✅ Supported
- Safari: ✅ Supported
- Opera: ✅ Supported

---

## Next Steps

After successfully running the application:

1. **Read the Documentation**
   - `README.md` - Complete documentation
   - `FEATURES.md` - Feature details
   - `SETUP_GUIDE.md` - Detailed setup

2. **Test Different URLs**
   - Start with simple sites
   - Try your own websites
   - Compare results

3. **Explore Features**
   - Try all issue categories
   - Copy and test fixed code
   - Review AI suggestions

4. **Learn About Accessibility**
   - Understand WCAG criteria
   - Learn from the suggestions
   - Apply fixes to your projects

---

## Getting Help

If you encounter issues:

1. Check this guide's troubleshooting section
2. Review error messages in terminals
3. Check browser console (F12)
4. Verify all prerequisites are met
5. Try restarting both servers

---

## Success Checklist

Before considering setup complete, verify:

- [ ] Node.js and npm are installed
- [ ] Backend dependencies installed successfully
- [ ] Frontend dependencies installed successfully
- [ ] Gemini API key is configured in .env
- [ ] Backend starts without errors on port 3001
- [ ] Frontend starts without errors on port 3000
- [ ] Health check endpoint returns success
- [ ] Frontend loads in browser
- [ ] Can enter and submit a URL
- [ ] Scan completes and shows results

---

**You're all set! Happy accessibility testing! 🎉**