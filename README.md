# Accessibility Checker for Web Pages

A comprehensive web application that scans web pages for accessibility issues and provides AI-powered fix suggestions using Google's Gemini API.

## 🌟 Features

- **URL Input & Validation**: Enter any webpage URL to scan
- **Comprehensive Accessibility Checks**:
  - ✅ Missing Alt Text on images
  - ✅ Low Contrast ratios (WCAG standards)
  - ✅ Missing Labels on form inputs
  - ✅ Keyboard Accessibility issues
- **HTML File Upload** 📄:
  - Upload and test local HTML files
  - Complete accessibility analysis on uploaded files
  - Secure server-side processing
- **AI-Powered Suggestions**: Get intelligent fix recommendations from Google Gemini
- **Corrected HTML Generation**: View and copy fixed HTML snippets
- **Beautiful UI**: Modern, glass morphism design with smooth animations

## 🛠️ Technology Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- Puppeteer (web scraping)
- Cheerio (HTML parsing)
- Google Gemini AI
- CORS

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Google Gemini API Key ([Get it here](https://makersuite.google.com/app/apikey))

## 🚀 Installation & Setup

### 1. Clone or Navigate to Project Directory

```bash
cd accessibility-checker
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Configure environment variables
# Edit the .env file and add your Gemini API key
# GEMINI_API_KEY=your_actual_api_key_here
```

**Important**: Open `server/.env` and replace `your_gemini_api_key_here` with your actual Google Gemini API key.

### 3. Frontend Setup

```bash
# Navigate to client directory (from project root)
cd ../client

# Install dependencies
npm install
```

## 🎯 Running the Application

You need to run both the backend and frontend servers.

### Terminal 1 - Start Backend Server

```bash
cd server
npm start
```

The backend will start on `http://localhost:3001`

### Terminal 2 - Start Frontend Development Server

```bash
cd client
npm run dev
```

The frontend will start on `http://localhost:3000` and should automatically open in your browser.

## 📖 Usage

1. **Open the Application**: Navigate to `http://localhost:3000` in your browser
2. **Choose Input Method**:
   - **URL Mode**: Enter a webpage URL (e.g., `https://example.com`)
   - **File Upload Mode**: Upload a local HTML file
3. **Click Check**: Click the "Check" button to start the scan
4. **View Results**: Review the accessibility issues found, organized by category
5. **Explore Fixes**: Expand each issue to see:
   - Current problematic code
   - AI-generated suggestions
   - Fixed code snippets
6. **Copy Solutions**: Use the copy buttons to copy fixed code
7. **View Corrected HTML**: Scroll down to see a complete corrected HTML snippet

## 🎨 Features in Detail

### Alt Text Checker
- Identifies images without alt attributes
- Detects inadequate or generic alt text
- Suggests descriptive alt text using AI

### Contrast Checker
- Calculates color contrast ratios
- Checks against WCAG AA and AAA standards
- Suggests better color combinations

### Label Checker
- Finds form inputs without labels
- Checks for aria-label and aria-labelledby
- Suggests appropriate label text

### Keyboard Accessibility Checker
- Identifies interactive elements without keyboard support
- Checks tabindex usage
- Suggests proper ARIA roles and attributes

## 📊 WCAG Standards

This tool checks against:
- **WCAG 2.1 Level A**: Minimum accessibility requirements
- **WCAG 2.1 Level AA**: Recommended accessibility level
- **WCAG 2.1 Level AAA**: Enhanced accessibility

### Contrast Ratios
- Normal text: 4.5:1 (AA), 7:1 (AAA)
- Large text: 3:1 (AA), 4.5:1 (AAA)

## 🔧 Configuration

### Backend Port
Edit `server/.env`:
```env
PORT=3001
```

### Frontend API URL
Edit `client/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:3001/api';
```

## 📁 Project Structure

```
accessibility-checker/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── IssueCard.jsx
│   │   │   └── Results.jsx
│   │   ├── services/      # API service
│   │   │   └── api.js
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── server/                # Backend Node.js application
    ├── src/
    │   ├── config/        # Configuration
    │   │   └── gemini.js
    │   ├── services/      # Business logic
    │   │   ├── scraperService.js
    │   │   ├── altTextChecker.js
    │   │   ├── contrastChecker.js
    │   │   ├── labelChecker.js
    │   │   ├── keyboardChecker.js
    │   │   └── responsiveChecker.js  # NEW!
    │   ├── utils/         # Utility functions
    │   │   ├── colorUtils.js
    │   │   └── validators.js
    │   └── server.js      # Express server
    ├── .env               # Environment variables
    └── package.json
```

## 🐛 Troubleshooting

### Backend Issues

**Error: "GEMINI_API_KEY is not set"**
- Make sure you've added your API key to `server/.env`
- Restart the backend server after adding the key

**Error: "Failed to scrape webpage"**
- Check if the URL is accessible
- Some websites may block automated scraping
- Try a different URL

**Puppeteer Installation Issues**
- On Windows, you may need to install Visual C++ Build Tools
- Run: `npm install --global windows-build-tools`

### Frontend Issues

**Error: "No response from server"**
- Ensure the backend server is running on port 3001
- Check if there are any CORS errors in the browser console

**Port Already in Use**
- Change the port in `client/vite.config.js`
- Or kill the process using the port

## 🌐 API Endpoints

### POST `/api/check-accessibility`
Check accessibility of a webpage

**Request Body:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "url": "https://example.com",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "issues": {
    "altText": [...],
    "contrast": [...],
    "labels": [...],
    "keyboard": [...]
  },
  "summary": {
    "totalIssues": 15,
    "critical": 8,
    "warnings": 7,
    "passed": false
  },
  "correctedHtml": "..."
}
```

### POST `/api/check-file`
Check accessibility of an uploaded HTML file

**Request Body:** multipart/form-data with `htmlFile` field

**Response:** Same format as `/api/check-accessibility`

### GET `/api/health`
Check API health status

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License

## 🙏 Acknowledgments

- Google Gemini AI for intelligent suggestions
- Puppeteer for web scraping capabilities
- WCAG guidelines for accessibility standards
- React and Tailwind CSS communities

## 📧 Support

For issues and questions, please open an issue on the repository.

---

Built with ❤️ for a more accessible web