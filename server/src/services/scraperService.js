import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';

/**
 * Scrape webpage and return HTML content with computed styles
 */
export const scrapeWebpage = async (url) => {
  let browser;
  
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Set viewport for consistent rendering
    await page.setViewport({ width: 1920, height: 1080 });
    
    // Navigate to the URL
    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Get the HTML content
    const html = await page.content();
    
    // Get computed styles for all elements
    const elementsWithStyles = await page.evaluate(() => {
      const elements = [];
      const allElements = document.querySelectorAll('*');
      
      allElements.forEach((el, index) => {
        const computedStyle = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        
        elements.push({
          index,
          tagName: el.tagName.toLowerCase(),
          id: el.id,
          className: el.className,
          textContent: el.textContent?.substring(0, 100),
          styles: {
            color: computedStyle.color,
            backgroundColor: computedStyle.backgroundColor,
            fontSize: computedStyle.fontSize,
            fontWeight: computedStyle.fontWeight,
            display: computedStyle.display,
            visibility: computedStyle.visibility,
            opacity: computedStyle.opacity
          },
          attributes: {
            alt: el.getAttribute('alt'),
            src: el.getAttribute('src'),
            href: el.getAttribute('href'),
            type: el.getAttribute('type'),
            role: el.getAttribute('role'),
            ariaLabel: el.getAttribute('aria-label'),
            ariaLabelledby: el.getAttribute('aria-labelledby'),
            ariaDescribedby: el.getAttribute('aria-describedby'),
            tabindex: el.getAttribute('tabindex'),
            for: el.getAttribute('for'),
            name: el.getAttribute('name'),
            id: el.getAttribute('id')
          },
          isVisible: rect.width > 0 && rect.height > 0,
          hasTextContent: el.textContent && el.textContent.trim().length > 0
        });
      });
      
      return elements;
    });
    
    await browser.close();
    
    return {
      html,
      elementsWithStyles,
      url
    };
    
  } catch (error) {
    if (browser) {
      await browser.close();
    }
    throw new Error(`Failed to scrape webpage: ${error.message}`);
  }
};

/**
 * Parse HTML with Cheerio for additional analysis
 */
export const parseHtml = (html) => {
  return cheerio.load(html);
};

// Made with Bob
