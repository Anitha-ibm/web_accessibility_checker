# 📁 Project Structure

## Complete File Tree

```
accessibility-checker/
│
├── 📄 START_HERE.md              ⭐ Begin here!
├── 📄 README.md                  📚 Complete documentation
├── 📄 SETUP_GUIDE.md             🔧 Detailed setup
├── 📄 HOW_TO_RUN.md              🚀 Running instructions
├── 📄 FEATURES.md                ✨ Feature details
├── 📄 PROJECT_COMPLETE.md        ✅ Completion summary
├── 📄 PROJECT_STRUCTURE.md       📁 This file
│
├── 📂 server/                    🖥️ Backend Application
│   ├── 📄 package.json           Dependencies & scripts
│   ├── 📄 .env                   ⚙️ Environment variables (ADD YOUR API KEY HERE!)
│   │
│   └── 📂 src/
│       ├── 📄 server.js          🚀 Main Express server
│       │
│       ├── 📂 config/
│       │   └── 📄 gemini.js      🤖 AI configuration
│       │
│       ├── 📂 services/          🔍 Accessibility checkers
│       │   ├── 📄 scraperService.js      Web scraping
│       │   ├── 📄 altTextChecker.js      Alt text detection
│       │   ├── 📄 contrastChecker.js     Contrast analysis
│       │   ├── 📄 labelChecker.js        Label verification
│       │   └── 📄 keyboardChecker.js     Keyboard accessibility
│       │
│       └── 📂 utils/             🛠️ Utility functions
│           ├── 📄 colorUtils.js          Color calculations
│           └── 📄 validators.js          Validation helpers
│
└── 📂 client/                    💻 Frontend Application
    ├── 📄 package.json           Dependencies & scripts
    ├── 📄 vite.config.js         Vite configuration
    ├── 📄 tailwind.config.js     Tailwind CSS config
    ├── 📄 postcss.config.js      PostCSS config
    ├── 📄 index.html             HTML entry point
    │
    └── 📂 src/
        ├── 📄 main.jsx           🎯 React entry point
        ├── 📄 App.jsx            📱 Main application
        ├── 📄 index.css          🎨 Global styles
        │
        ├── 📂 components/        🧩 React components
        │   ├── 📄 Results.jsx            Results display
        │   └── 📄 IssueCard.jsx          Issue card
        │
        └── 📂 services/          🌐 API integration
            └── 📄 api.js                 HTTP client
```

---

## 📊 File Descriptions

### Documentation Files (Root)

| File | Purpose | When to Read |
|------|---------|--------------|
| `START_HERE.md` | Quick start guide | **Read first!** |
| `README.md` | Complete documentation | For full details |
| `SETUP_GUIDE.md` | Step-by-step setup | If you need help |
| `HOW_TO_RUN.md` | Running instructions | Before first run |
| `FEATURES.md` | Feature overview | To understand capabilities |
| `PROJECT_COMPLETE.md` | Project summary | For overview |
| `PROJECT_STRUCTURE.md` | This file | To understand structure |

### Backend Files

#### Configuration
- **`server/.env`** - Environment variables (⚠️ ADD YOUR API KEY HERE!)
- **`server/package.json`** - Dependencies and scripts

#### Core Server
- **`server/src/server.js`** - Express server, routes, main logic

#### AI Integration
- **`server/src/config/gemini.js`** - Google Gemini AI setup

#### Accessibility Services
- **`server/src/services/scraperService.js`** - Puppeteer web scraping
- **`server/src/services/altTextChecker.js`** - Image alt text detection
- **`server/src/services/contrastChecker.js`** - Color contrast analysis
- **`server/src/services/labelChecker.js`** - Form label verification
- **`server/src/services/keyboardChecker.js`** - Keyboard accessibility

#### Utilities
- **`server/src/utils/colorUtils.js`** - WCAG contrast calculations
- **`server/src/utils/validators.js`** - Input validation

### Frontend Files

#### Configuration
- **`client/package.json`** - Dependencies and scripts
- **`client/vite.config.js`** - Vite build tool config
- **`client/tailwind.config.js`** - Tailwind CSS config
- **`client/postcss.config.js`** - PostCSS config
- **`client/index.html`** - HTML template

#### React Application
- **`client/src/main.jsx`** - React entry point
- **`client/src/App.jsx`** - Main application component
- **`client/src/index.css`** - Global styles with Tailwind

#### Components
- **`client/src/components/Results.jsx`** - Results display with tabs
- **`client/src/components/IssueCard.jsx`** - Individual issue card

#### Services
- **`client/src/services/api.js`** - Axios HTTP client for API calls

---

## 🔄 Data Flow

```
User Input (URL)
    ↓
Frontend (React)
    ↓
API Request (Axios)
    ↓
Backend (Express)
    ↓
Web Scraping (Puppeteer)
    ↓
Accessibility Checks (Services)
    ↓
AI Suggestions (Gemini)
    ↓
Response (JSON)
    ↓
Frontend Display (Results)
    ↓
User Views Issues & Fixes
```

---

## 🎯 Key Files to Modify

### To Change Backend Behavior
- `server/src/services/*.js` - Modify checking logic
- `server/src/server.js` - Add new endpoints
- `server/src/config/gemini.js` - Adjust AI prompts

### To Change Frontend Appearance
- `client/src/App.jsx` - Main UI layout
- `client/src/components/*.jsx` - Component styling
- `client/src/index.css` - Global styles
- `client/tailwind.config.js` - Tailwind theme

### To Change Configuration
- `server/.env` - Backend settings
- `client/src/services/api.js` - API endpoint URL
- `server/src/server.js` - Port, CORS settings

---

## 📦 Dependencies

### Backend (server/package.json)
```json
{
  "@google/generative-ai": "AI integration",
  "cheerio": "HTML parsing",
  "cors": "Cross-origin requests",
  "dotenv": "Environment variables",
  "express": "Web server",
  "puppeteer": "Web scraping"
}
```

### Frontend (client/package.json)
```json
{
  "react": "UI framework",
  "react-dom": "React rendering",
  "axios": "HTTP client",
  "lucide-react": "Icons",
  "vite": "Build tool",
  "tailwindcss": "CSS framework"
}
```

---

## 🔧 Configuration Files

### Backend
- `.env` - Environment variables (API key, port)
- `package.json` - Dependencies, scripts

### Frontend
- `vite.config.js` - Dev server, build settings
- `tailwind.config.js` - CSS framework config
- `postcss.config.js` - CSS processing
- `package.json` - Dependencies, scripts

---

## 📝 Important Notes

### Files You MUST Edit
1. ⚠️ **`server/.env`** - Add your Gemini API key

### Files You Might Edit
- `server/src/server.js` - Change port or add features
- `client/src/services/api.js` - Change API URL
- `client/tailwind.config.js` - Customize colors/theme

### Files You Shouldn't Edit (Unless You Know What You're Doing)
- `package.json` files - Dependency management
- Config files - Build and tooling setup
- `node_modules/` - Installed dependencies (auto-generated)

---

## 🚀 Quick Navigation

**Want to...**
- **Get started?** → Read `START_HERE.md`
- **Understand features?** → Read `FEATURES.md`
- **Set up the project?** → Read `SETUP_GUIDE.md`
- **Run the application?** → Read `HOW_TO_RUN.md`
- **See full docs?** → Read `README.md`
- **Check completion?** → Read `PROJECT_COMPLETE.md`
- **Understand structure?** → You're here! ✅

---

## 📊 Project Statistics

- **Total Files**: 30+ files
- **Backend Files**: 12 files
- **Frontend Files**: 11 files
- **Documentation**: 7 files
- **Lines of Code**: ~2,900 lines
- **Technologies**: 10+ technologies

---

**This structure is designed for clarity, maintainability, and ease of understanding!** 🎉