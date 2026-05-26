# Server Architecture Documentation

## Overview

The backend server is a **Node.js/Express** application that provides the core functionality for the Accessibility Checker. It handles web scraping, accessibility analysis, AI-powered suggestions, and responsive testing.

## Why We Need a Backend Server

### 1. Browser Automation with Puppeteer 🤖

**Purpose**: Scrape and analyze live websites

**Why Backend?**
- Puppeteer requires Node.js runtime (cannot run in browsers)
- Needs access to Chrome/Chromium binary
- Requires system-level permissions

**What it does**:
```javascript
// Opens a headless browser
const browser = await puppeteer.launch();
const page = await browser.newPage();

// Navigates to URL and waits for content
await page.goto(url, { waitUntil: 'networkidle2' });

// Extracts computed styles (not just inline)
const styles = await page.evaluate(() => {
  return window.getComputedStyle(element);
});
```

**Benefits**:
- ✅ Renders JavaScript-heavy websites
- ✅ Captures computed CSS styles
- ✅ Handles dynamic content
- ✅ Takes screenshots
- ✅ Simulates different viewports

---

### 2. AI Integration (Google Gemini) 🧠

**Purpose**: Generate intelligent fix suggestions

**Why Backend?**
- **Security**: API keys must never be exposed to the browser
- **Rate Limiting**: Control API usage server-side
- **Cost Management**: Track and limit API calls

**What it does**:
```javascript
// Securely stored in .env file
const API_KEY = process.env.GEMINI_API_KEY;

// Generates context-aware suggestions
const suggestion = await generateAISuggestion(prompt);
```

**Benefits**:
- ✅ Secure API key storage
- ✅ Context-aware recommendations
- ✅ Corrected code snippets
- ✅ Best practices guidance

---

### 3. Cross-Origin Resource Sharing (CORS) 🌐

**Purpose**: Access any website without restrictions

**Why Backend?**
- Browsers enforce CORS policy (security restriction)
- Cannot fetch resources from different domains
- Backend can bypass these restrictions

**Browser Limitation**:
```javascript
// ❌ This fails in browser due to CORS
fetch('https://example.com')
  .then(res => res.text())
  .catch(err => console.error('CORS error'));
```

**Backend Solution**:
```javascript
// ✅ Backend can access any URL
const response = await page.goto('https://example.com');
const html = await response.text();
```

**Benefits**:
- ✅ Access any website
- ✅ Fetch external CSS files
- ✅ Load cross-origin resources
- ✅ No CORS restrictions

---

### 4. Complete Style Analysis 🎨

**Purpose**: Analyze final computed styles

**Why Backend?**
- Browsers only see inline styles in HTML source
- Need to compute CSS cascade (external + internal + inline)
- Must resolve CSS variables and calculations

**Frontend Limitation**:
```html
<!-- Frontend only sees this -->
<div style="color: red;">Text</div>

<!-- But actual style might be from CSS file -->
<link rel="stylesheet" href="styles.css">
```

**Backend Capability**:
```javascript
// Gets final computed style after CSS cascade
const computedStyle = await page.evaluate((el) => {
  const style = window.getComputedStyle(el);
  return {
    color: style.color,           // rgb(255, 0, 0)
    backgroundColor: style.backgroundColor,
    fontSize: style.fontSize,
    // ... all computed properties
  };
}, element);
```

**Benefits**:
- ✅ Accurate color contrast calculation
- ✅ Real font sizes
- ✅ Actual background colors
- ✅ Complete style information

---

### 5. Responsive Testing Automation 📱💻

**Purpose**: Test multiple viewports automatically

**Why Backend?**
- Requires browser automation
- Need to programmatically change viewport
- Must capture screenshots at each size
- Analyze DOM at different breakpoints

**What it does**:
```javascript
// Test 9 different viewports
const viewports = [
  { width: 320, height: 568 },   // Mobile
  { width: 768, height: 1024 },  // Tablet
  { width: 1920, height: 1080 }  // Desktop
];

for (const viewport of viewports) {
  await page.setViewport(viewport);
  await page.goto(url);
  
  // Detect issues
  const issues = await detectResponsiveIssues(page);
  
  // Capture screenshot if issues found
  if (issues.length > 0) {
    await page.screenshot({ path: 'screenshot.png' });
  }
}
```

**Benefits**:
- ✅ Automated testing across 9 viewports
- ✅ Screenshot capture
- ✅ Issue detection
- ✅ Performance metrics

---

### 6. Secure File Processing 📄

**Purpose**: Handle uploaded HTML files safely

**Why Backend?**
- File validation and sanitization
- Size limit enforcement (5MB)
- Secure file parsing
- Prevent malicious uploads

**What it does**:
```javascript
// Multer middleware for file handling
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/html') {
      cb(null, true);
    } else {
      cb(new Error('Only HTML files allowed'));
    }
  }
});

// Process uploaded file
app.post('/api/check-file', upload.single('htmlFile'), async (req, res) => {
  const htmlContent = req.file.buffer.toString('utf-8');
  const results = await checkHtmlFile(htmlContent);
  res.json(results);
});
```

**Benefits**:
- ✅ Secure file handling
- ✅ Size validation
- ✅ Type checking
- ✅ Memory-efficient processing

---

## Server Architecture

### Directory Structure

```
server/
├── src/
│   ├── server.js              # Main Express server
│   ├── config/
│   │   └── gemini.js          # AI configuration
│   ├── services/
│   │   ├── scraperService.js      # Web scraping
│   │   ├── altTextChecker.js      # Alt text validation
│   │   ├── contrastChecker.js     # Color contrast
│   │   ├── labelChecker.js        # Form labels
│   │   ├── keyboardChecker.js     # Keyboard access
│   │   ├── responsiveChecker.js   # Responsive testing
│   │   └── htmlFileChecker.js     # File processing
│   └── utils/
│       ├── colorUtils.js      # Color calculations
│       └── validators.js      # Input validation
├── screenshots/               # Generated screenshots
├── .env                      # Environment variables
└── package.json              # Dependencies
```

### API Endpoints

#### 1. Health Check
```
GET /api/health
```
Returns server status

#### 2. URL Accessibility Check
```
POST /api/check-accessibility
Body: { url: "https://example.com" }
```
Checks accessibility of a live website

#### 3. File Upload Check
```
POST /api/check-file
Body: FormData with 'htmlFile'
```
Checks accessibility of uploaded HTML file

#### 4. Responsive Design Check
```
POST /api/check-responsive
Body: { url: "https://example.com", viewports: [...] }
```
Tests responsive design across multiple viewports

#### 5. Screenshot Capture
```
POST /api/capture-screenshot
Body: { url: "https://example.com", viewport: {...} }
```
Captures screenshot at specific viewport

---

## Data Flow

### URL Checking Flow

```
1. Frontend sends URL
   ↓
2. Server validates URL
   ↓
3. Puppeteer opens URL in headless browser
   ↓
4. Extract HTML + computed styles
   ↓
5. Run accessibility checks:
   - Alt text checker
   - Contrast checker
   - Label checker
   - Keyboard checker
   ↓
6. Generate AI suggestions (Gemini API)
   ↓
7. Combine results
   ↓
8. Return JSON response to frontend
   ↓
9. Frontend displays results
```

### File Upload Flow

```
1. Frontend uploads HTML file
   ↓
2. Multer middleware validates file
   ↓
3. Server reads file content
   ↓
4. Parse HTML with Cheerio
   ↓
5. Extract elements and inline styles
   ↓
6. Run accessibility checks
   ↓
7. Generate AI suggestions
   ↓
8. Return results to frontend
```

### Responsive Testing Flow

```
1. Frontend requests responsive test
   ↓
2. Server launches Puppeteer
   ↓
3. For each viewport (9 total):
   - Set viewport size
   - Navigate to URL
   - Wait for page load
   - Detect responsive issues:
     * Horizontal scroll
     * Element overflow
     * Text overlapping
     * Small touch targets
     * Navigation issues
     * Image overflow
   - Capture screenshot if issues found
   ↓
4. Compile results for all viewports
   ↓
5. Return comprehensive report
```

---

## Key Technologies

### 1. Express.js
- Web server framework
- RESTful API endpoints
- Middleware support
- Request/response handling

### 2. Puppeteer
- Headless Chrome automation
- Web scraping
- Screenshot capture
- Viewport simulation

### 3. Cheerio
- HTML parsing
- DOM traversal
- jQuery-like syntax
- Fast and efficient

### 4. Google Gemini AI
- Natural language processing
- Code generation
- Context-aware suggestions
- Best practices recommendations

### 5. Multer
- File upload handling
- Memory storage
- File validation
- Size limits

---

## Environment Variables

Required in `.env` file:

```env
# Server Configuration
PORT=3001

# Google Gemini AI
GEMINI_API_KEY=your_api_key_here
```

---

## Performance Considerations

### 1. Concurrent Processing
```javascript
// Run checks in parallel
const [altText, contrast, labels, keyboard] = await Promise.all([
  checkAltText(elements),
  checkContrast(elements),
  checkLabels(elements),
  checkKeyboardAccessibility(elements)
]);
```

### 2. Resource Management
- Browser instances are closed after use
- Memory is freed after processing
- Screenshots are stored efficiently
- File uploads use memory storage (not disk)

### 3. Error Handling
- Try-catch blocks at all levels
- Graceful degradation
- Timeout management
- User-friendly error messages

---

## Security Measures

### 1. API Key Protection
- Stored in `.env` file
- Never exposed to frontend
- Not committed to version control

### 2. Input Validation
- URL format validation
- File type checking
- Size limits enforced
- Sanitization of user input

### 3. CORS Configuration
- Controlled cross-origin access
- Specific origin allowlist
- Secure headers

### 4. File Upload Security
- Type validation (HTML only)
- Size limits (5MB max)
- Memory storage (no disk writes)
- Content sanitization

---

## Scalability

### Current Limitations
- Single server instance
- Sequential viewport testing
- No caching mechanism
- No rate limiting

### Future Enhancements
- Load balancing
- Redis caching
- Queue system for long-running tasks
- Rate limiting per user
- Database for result storage
- Horizontal scaling

---

## Monitoring & Logging

### Console Logging
```javascript
console.log(`Checking accessibility for: ${url}`);
console.log(`Found ${totalIssues} issues`);
console.error('Error:', error.message);
```

### Metrics Tracked
- Request count
- Processing time
- Error rates
- API usage

---

## Comparison: Frontend vs Backend

| Feature | Frontend Only | With Backend |
|---------|--------------|--------------|
| Web Scraping | ❌ CORS blocked | ✅ Full access |
| Computed Styles | ❌ Inline only | ✅ Complete cascade |
| AI Suggestions | ❌ Insecure | ✅ Secure API key |
| Screenshots | ❌ Limited | ✅ Full-page |
| Responsive Testing | ❌ Manual | ✅ Automated |
| File Processing | ⚠️ Limited | ✅ Secure |
| External CSS | ❌ Cannot access | ✅ Full analysis |

---

## Conclusion

The backend server is **essential** for this application because it:

1. ✅ Enables browser automation (Puppeteer)
2. ✅ Secures AI API keys (Gemini)
3. ✅ Bypasses CORS restrictions
4. ✅ Provides complete style analysis
5. ✅ Automates responsive testing
6. ✅ Handles file uploads securely

**Without the backend, the application would be limited to basic HTML parsing with no computed styles, no AI suggestions, and no ability to test external websites.**

The server is the **brain** of the application - it performs all the complex operations that make comprehensive accessibility checking possible! 🧠💪

---

Made with ❤️ by Bob