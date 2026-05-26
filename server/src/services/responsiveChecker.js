import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Comprehensive viewport configurations for testing
 */
const VIEWPORTS = {
  mobile: [
    { width: 320, height: 568, name: 'Mobile 320x568' },
    { width: 375, height: 667, name: 'Mobile 375x667' },
    { width: 425, height: 768, name: 'Mobile 425x768' }
  ],
  tablet: [
    { width: 768, height: 1024, name: 'Tablet 768x1024' },
    { width: 820, height: 1180, name: 'Tablet 820x1180' }
  ],
  laptop: [
    { width: 1024, height: 768, name: 'Laptop 1024x768' },
    { width: 1280, height: 800, name: 'Laptop 1280x800' }
  ],
  desktop: [
    { width: 1440, height: 900, name: 'Desktop 1440x900' },
    { width: 1920, height: 1080, name: 'Desktop 1920x1080' }
  ]
};

/**
 * Get all viewports as a flat array
 */
const getAllViewports = () => {
  return [
    ...VIEWPORTS.mobile,
    ...VIEWPORTS.tablet,
    ...VIEWPORTS.laptop,
    ...VIEWPORTS.desktop
  ];
};

/**
 * Ensure screenshots directory exists
 */
const ensureScreenshotsDir = () => {
  const screenshotsDir = path.join(__dirname, '../../screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }
  return screenshotsDir;
};

/**
 * Check for responsive issues on a page
 */
const detectResponsiveIssues = async (page, viewport) => {
  const issues = [];

  try {
    // Check for horizontal scrolling
    const hasHorizontalScroll = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    if (hasHorizontalScroll) {
      issues.push('Horizontal scroll detected');
    }

    // Check for overflowing elements
    const overflowingElements = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      let count = 0;
      const overflowing = [];

      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.right > window.innerWidth + 10) { // 10px tolerance
          count++;
          const tagName = el.tagName.toLowerCase();
          const className = el.className ? `.${el.className.split(' ')[0]}` : '';
          const id = el.id ? `#${el.id}` : '';
          overflowing.push(`${tagName}${id}${className}`);
        }
      });

      return { count, elements: overflowing.slice(0, 5) }; // Return first 5
    });

    if (overflowingElements.count > 0) {
      issues.push(`${overflowingElements.count} element(s) overflowing viewport: ${overflowingElements.elements.join(', ')}`);
    }

    // Check for text overlapping
    const textOverlapping = await page.evaluate(() => {
      const textElements = document.querySelectorAll('p, span, h1, h2, h3, h4, h5, h6, a, button');
      let overlapping = 0;

      for (let i = 0; i < textElements.length; i++) {
        const rect1 = textElements[i].getBoundingClientRect();
        if (rect1.width === 0 || rect1.height === 0) continue;

        for (let j = i + 1; j < textElements.length; j++) {
          const rect2 = textElements[j].getBoundingClientRect();
          if (rect2.width === 0 || rect2.height === 0) continue;

          // Check if rectangles overlap
          if (!(rect1.right < rect2.left || 
                rect1.left > rect2.right || 
                rect1.bottom < rect2.top || 
                rect1.top > rect2.bottom)) {
            overlapping++;
            break;
          }
        }
      }

      return overlapping;
    });

    if (textOverlapping > 0) {
      issues.push(`${textOverlapping} text element(s) overlapping detected`);
    }

    // Check for hidden or clipped buttons/content
    const hiddenInteractive = await page.evaluate(() => {
      const interactive = document.querySelectorAll('button, a, input, select, textarea');
      let hidden = 0;
      const hiddenElements = [];

      interactive.forEach(el => {
        const rect = el.getBoundingClientRect();
        const style = window.getComputedStyle(el);
        
        if (rect.width === 0 || rect.height === 0 || 
            style.display === 'none' || 
            style.visibility === 'hidden' ||
            style.opacity === '0' ||
            rect.bottom < 0 || rect.right < 0) {
          hidden++;
          const tagName = el.tagName.toLowerCase();
          const text = el.textContent.trim().substring(0, 20);
          hiddenElements.push(`${tagName}: "${text}"`);
        }
      });

      return { count: hidden, elements: hiddenElements.slice(0, 3) };
    });

    if (hiddenInteractive.count > 0) {
      issues.push(`${hiddenInteractive.count} interactive element(s) hidden or clipped: ${hiddenInteractive.elements.join(', ')}`);
    }

    // Check navigation/menu issues
    const navIssues = await page.evaluate(() => {
      const navElements = document.querySelectorAll('nav, [role="navigation"], .navbar, .menu, header');
      const problems = [];

      navElements.forEach(nav => {
        const rect = nav.getBoundingClientRect();
        
        // Check if nav is too wide
        if (rect.width > window.innerWidth) {
          problems.push('Navigation wider than viewport');
        }

        // Check if nav items are stacked properly on mobile
        const links = nav.querySelectorAll('a, button');
        if (links.length > 5 && window.innerWidth < 768) {
          let horizontalLayout = true;
          let prevTop = null;
          
          links.forEach(link => {
            const linkRect = link.getBoundingClientRect();
            if (prevTop !== null && Math.abs(linkRect.top - prevTop) < 5) {
              horizontalLayout = true;
            } else if (prevTop !== null) {
              horizontalLayout = false;
            }
            prevTop = linkRect.top;
          });

          if (horizontalLayout && links.length > 5) {
            problems.push('Navigation items not stacking on mobile');
          }
        }
      });

      return problems;
    });

    issues.push(...navIssues);

    // Check for images exceeding container width
    const imageIssues = await page.evaluate(() => {
      const images = document.querySelectorAll('img');
      let oversized = 0;
      const problematic = [];

      images.forEach(img => {
        const rect = img.getBoundingClientRect();
        const parent = img.parentElement;
        const parentRect = parent ? parent.getBoundingClientRect() : null;

        if (parentRect && rect.width > parentRect.width + 10) {
          oversized++;
          problematic.push(img.src.substring(0, 50));
        }

        if (rect.width > window.innerWidth) {
          oversized++;
          problematic.push(img.src.substring(0, 50));
        }
      });

      return { count: oversized, images: problematic.slice(0, 3) };
    });

    if (imageIssues.count > 0) {
      issues.push(`${imageIssues.count} image(s) exceeding container width`);
    }

    // Check for broken layouts (elements with negative positions)
    const brokenLayout = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      let broken = 0;

      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const style = window.getComputedStyle(el);
        
        if (style.position === 'absolute' || style.position === 'fixed') {
          if (rect.left < -100 || rect.top < -100) {
            broken++;
          }
        }
      });

      return broken;
    });

    if (brokenLayout > 0) {
      issues.push(`${brokenLayout} element(s) with broken positioning detected`);
    }

  } catch (error) {
    issues.push(`Error during issue detection: ${error.message}`);
  }

  return issues;
};

/**
 * Test a single viewport
 */
const testViewport = async (browser, url, viewport, screenshotsDir) => {
  const page = await browser.newPage();
  
  try {
    // Set viewport
    await page.setViewport({
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1
    });

    console.log(`Testing ${viewport.name}...`);

    // Navigate to URL with timeout
    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // Wait for page to fully load
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Detect responsive issues
    const issues = await detectResponsiveIssues(page, viewport);

    const status = issues.length === 0 ? 'Pass' : 'Fail';
    let screenshotPath = null;

    // Capture screenshot if there are issues
    if (issues.length > 0) {
      const filename = `${viewport.name.replace(/\s+/g, '-').toLowerCase()}.png`;
      screenshotPath = path.join(screenshotsDir, filename);
      
      await page.screenshot({
        path: screenshotPath,
        fullPage: true
      });

      // Return relative path for response
      screenshotPath = `screenshots/${filename}`;
    }

    return {
      viewport: viewport.name,
      dimensions: `${viewport.width}x${viewport.height}`,
      status,
      issues,
      screenshot: screenshotPath,
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    return {
      viewport: viewport.name,
      dimensions: `${viewport.width}x${viewport.height}`,
      status: 'Error',
      issues: [`Failed to test viewport: ${error.message}`],
      screenshot: null,
      timestamp: new Date().toISOString()
    };
  } finally {
    await page.close();
  }
};

/**
 * Check responsive design across all viewports
 */
export const checkResponsiveDesign = async (url, customViewports = null) => {
  let browser;
  
  try {
    // Ensure screenshots directory exists
    const screenshotsDir = ensureScreenshotsDir();

    // Launch browser
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    // Use custom viewports or default ones
    const viewportsToTest = customViewports || getAllViewports();

    console.log(`Starting responsive testing for ${url}`);
    console.log(`Testing ${viewportsToTest.length} viewports...`);

    // Test all viewports
    const results = [];
    for (const viewport of viewportsToTest) {
      const result = await testViewport(browser, url, viewport, screenshotsDir);
      results.push(result);
    }

    // Generate summary
    const summary = {
      totalViewports: results.length,
      passed: results.filter(r => r.status === 'Pass').length,
      failed: results.filter(r => r.status === 'Fail').length,
      errors: results.filter(r => r.status === 'Error').length,
      totalIssues: results.reduce((sum, r) => sum + r.issues.length, 0)
    };

    console.log(`Testing complete: ${summary.passed} passed, ${summary.failed} failed, ${summary.errors} errors`);

    return {
      url,
      testDate: new Date().toISOString(),
      results,
      summary
    };

  } catch (error) {
    throw new Error(`Responsive check failed: ${error.message}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
};

/**
 * Capture screenshot at specific viewport
 */
export const captureScreenshot = async (url, viewport = { width: 1920, height: 1080 }) => {
  let browser;
  
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    
    await page.setViewport({
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1
    });

    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    const screenshot = await page.screenshot({
      fullPage: true,
      type: 'png'
    });

    return screenshot;

  } catch (error) {
    throw new Error(`Screenshot capture failed: ${error.message}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
};

export { VIEWPORTS, getAllViewports };

// Made with Bob