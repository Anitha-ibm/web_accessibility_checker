import { parseHtml } from './scraperService.js';
import { checkAltText } from './altTextChecker.js';
import { checkContrast } from './contrastChecker.js';
import { checkLabels } from './labelChecker.js';
import { checkKeyboardAccessibility } from './keyboardChecker.js';
import * as cheerio from 'cheerio';

/**
 * Extract elements with computed styles from HTML content
 * Note: Without a browser, we can't get computed styles, so we'll extract inline styles
 */
const extractElementsFromHtml = (html) => {
  const $ = cheerio.load(html);
  const elements = [];

  // Get all elements with relevant attributes
  $('*').each((index, element) => {
    const $el = $(element);
    const tagName = element.tagName.toLowerCase();
    
    // Skip script and style tags
    if (tagName === 'script' || tagName === 'style') {
      return;
    }

    const elementData = {
      tagName,
      attributes: element.attribs || {},
      text: $el.text().trim(),
      html: $.html(element),
      styles: {
        color: $el.css('color') || $el.attr('style')?.match(/color:\s*([^;]+)/)?.[1] || '',
        backgroundColor: $el.css('background-color') || $el.attr('style')?.match(/background-color:\s*([^;]+)/)?.[1] || '',
        fontSize: $el.css('font-size') || $el.attr('style')?.match(/font-size:\s*([^;]+)/)?.[1] || '',
        display: $el.css('display') || $el.attr('style')?.match(/display:\s*([^;]+)/)?.[1] || '',
        position: $el.css('position') || $el.attr('style')?.match(/position:\s*([^;]+)/)?.[1] || '',
      },
      selector: generateSelector($el, $)
    };

    elements.push(elementData);
  });

  return elements;
};

/**
 * Generate a CSS selector for an element
 */
const generateSelector = ($el, $) => {
  const element = $el[0];
  if (!element) return '';

  const tagName = element.tagName.toLowerCase();
  const id = $el.attr('id');
  const classes = $el.attr('class');

  if (id) {
    return `${tagName}#${id}`;
  }

  if (classes) {
    const classList = classes.split(' ').filter(c => c.trim());
    if (classList.length > 0) {
      return `${tagName}.${classList[0]}`;
    }
  }

  // Try to find a unique path
  let path = tagName;
  let parent = $el.parent();
  let depth = 0;

  while (parent.length && depth < 3) {
    const parentTag = parent[0].tagName?.toLowerCase();
    if (parentTag && parentTag !== 'html' && parentTag !== 'body') {
      path = `${parentTag} > ${path}`;
    }
    parent = parent.parent();
    depth++;
  }

  return path;
};

/**
 * Check accessibility of uploaded HTML file
 */
export const checkHtmlFile = async (htmlContent, filename) => {
  try {
    console.log(`Checking accessibility for uploaded file: ${filename}`);

    // Parse HTML
    const $ = parseHtml(htmlContent);
    
    // Extract elements (without browser, we have limited style info)
    const elementsWithStyles = extractElementsFromHtml(htmlContent);

    console.log(`Extracted ${elementsWithStyles.length} elements from HTML file`);

    // Run all accessibility checks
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

    console.log(`File check complete. Found ${totalIssues} issues.`);

    return {
      filename,
      timestamp: new Date().toISOString(),
      issues: allIssues,
      summary: {
        totalIssues,
        critical: criticalIssues,
        warnings,
        passed: totalIssues === 0
      },
      note: 'File upload analysis has limitations: computed styles from CSS files are not available. For complete analysis, host the file and use URL checking.'
    };

  } catch (error) {
    throw new Error(`Failed to check HTML file: ${error.message}`);
  }
};

// Made with Bob