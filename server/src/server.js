import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { scrapeWebpage, parseHtml } from './services/scraperService.js';
import { checkAltText } from './services/altTextChecker.js';
import { checkContrast } from './services/contrastChecker.js';
import { checkLabels } from './services/labelChecker.js';
import { checkKeyboardAccessibility } from './services/keyboardChecker.js';
import { checkHtmlFile } from './services/htmlFileChecker.js';
import { isValidUrl } from './utils/validators.js';
import { generateAISuggestion } from './config/gemini.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept only HTML files
    if (file.mimetype === 'text/html' || file.originalname.endsWith('.html')) {
      cb(null, true);
    } else {
      cb(new Error('Only HTML files are allowed'));
    }
  }
});

// Multer error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File too large',
        message: 'File size must be less than 5MB'
      });
    }
    return res.status(400).json({
      error: 'File upload error',
      message: error.message
    });
  } else if (error) {
    return res.status(400).json({
      error: 'Upload error',
      message: error.message
    });
  }
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Accessibility Checker API is running' });
});

// Main accessibility check endpoint
app.post('/api/check-accessibility', async (req, res) => {
  try {
    const { url } = req.body;
    
    // Validate URL
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
    
    if (!isValidUrl(url)) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }
    
    console.log(`Checking accessibility for: ${url}`);
    
    // Scrape the webpage
    const { html, elementsWithStyles } = await scrapeWebpage(url);
    const $ = parseHtml(html);
    
    // Run all accessibility checks
    console.log('Running accessibility checks...');
    
    const [altTextIssues, contrastIssues, labelIssues, keyboardIssues] = await Promise.all([
      checkAltText(elementsWithStyles, $),
      checkContrast(elementsWithStyles),
      checkLabels(elementsWithStyles, $),
      checkKeyboardAccessibility(elementsWithStyles)
    ]);
    
    // Combine all issues
    const allIssues = {
      altText: altTextIssues,
      contrast: contrastIssues,
      labels: labelIssues,
      keyboard: keyboardIssues
    };
    
    // Calculate summary
    const totalIssues = 
      altTextIssues.length + 
      contrastIssues.length + 
      labelIssues.length + 
      keyboardIssues.length;
    
    const criticalIssues = [
      ...altTextIssues,
      ...contrastIssues,
      ...labelIssues,
      ...keyboardIssues
    ].filter(issue => issue.severity === 'critical').length;
    
    const warnings = totalIssues - criticalIssues;
    
    // Generate corrected HTML snippet (bonus feature)
    let correctedHtml = '';
    try {
      correctedHtml = await generateCorrectedHtml(allIssues, html);
    } catch (error) {
      console.error('Error generating corrected HTML:', error);
      correctedHtml = 'Unable to generate corrected HTML at this time.';
    }
    
    // Prepare response
    const response = {
      url,
      timestamp: new Date().toISOString(),
      issues: allIssues,
      summary: {
        totalIssues,
        critical: criticalIssues,
        warnings,
        passed: totalIssues === 0
      },
      correctedHtml
    };
    
    console.log(`Check complete. Found ${totalIssues} issues.`);
    res.json(response);
    
  } catch (error) {
    console.error('Error checking accessibility:', error);
    res.status(500).json({ 
      error: 'Failed to check accessibility',
      message: error.message
    });
  }
});

// HTML file upload endpoint
app.post('/api/check-file', upload.single('htmlFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filename = req.file.originalname;
    const htmlContent = req.file.buffer.toString('utf-8');

    console.log(`Checking uploaded file: ${filename}`);

    // Check the HTML file
    const results = await checkHtmlFile(htmlContent, filename);

    // Generate corrected HTML snippet
    let correctedHtml = '';
    try {
      correctedHtml = await generateCorrectedHtml(results.issues, htmlContent);
    } catch (error) {
      console.error('Error generating corrected HTML:', error);
      correctedHtml = 'Unable to generate corrected HTML at this time.';
    }

    results.correctedHtml = correctedHtml;

    console.log(`File check complete. Found ${results.summary.totalIssues} issues.`);
    res.json(results);

  } catch (error) {
    console.error('Error checking file:', error);
    res.status(500).json({
      error: 'Failed to check file',
      message: error.message
    });
  }
});

/**
 * Generate corrected HTML snippet with fixes applied
 */
const generateCorrectedHtml = async (issues, originalHtml) => {
  const allIssuesArray = [
    ...issues.altText,
    ...issues.contrast,
    ...issues.labels,
    ...issues.keyboard
  ];
  
  if (allIssuesArray.length === 0) {
    return 'No issues found! The page appears to be accessible.';
  }
  
  // Take first 5 issues for demonstration
  const sampleIssues = allIssuesArray.slice(0, 5);
  
  const prompt = `Given these accessibility issues found on a webpage, generate a corrected HTML snippet showing how to fix them:

${sampleIssues.map((issue, index) => `
Issue ${index + 1}:
- Type: ${issue.type}
- Element: ${issue.element}
- Problem: ${issue.description}
- Current code: ${issue.currentCode}
- Suggested fix: ${issue.aiSuggestion || issue.fixedCode}
`).join('\n')}

Generate a clean, corrected HTML snippet (max 30 lines) that demonstrates these fixes. Include comments explaining the changes.`;

  try {
    const correctedSnippet = await generateAISuggestion(prompt);
    return correctedSnippet;
  } catch (error) {
    // Fallback: return manual fixes
    return sampleIssues.map(issue => 
      `<!-- Fix for ${issue.type} -->\n${issue.fixedCode || issue.aiSuggestion}`
    ).join('\n\n');
  }
};

// Global error handlers
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start server with error handling
const server = app.listen(PORT, () => {
  console.log(`🚀 Accessibility Checker API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔍 Check endpoint: POST http://localhost:${PORT}/api/check-accessibility`);
}).on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Error: Port ${PORT} is already in use.`);
    console.error('Please try one of the following:');
    console.error(`1. Stop the process using port ${PORT}`);
    console.error(`2. Use a different port by setting PORT environment variable`);
    console.error(`   Example: PORT=3002 npm start`);
  } else if (error.code === 'EACCES') {
    console.error(`❌ Error: Permission denied to use port ${PORT}`);
    console.error('Try using a port number above 1024');
  } else {
    console.error('❌ Server error:', error);
  }
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\nSIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

// Made with Bob
