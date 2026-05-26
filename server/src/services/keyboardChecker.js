import { generateAISuggestion } from '../config/gemini.js';
import { isInteractiveElement } from '../utils/validators.js';

/**
 * Check for keyboard accessibility issues
 */
export const checkKeyboardAccessibility = async (elementsWithStyles) => {
  const issues = [];
  
  // Filter interactive elements
  const interactiveElements = elementsWithStyles.filter(el => 
    isInteractiveElement(el.tagName) ||
    el.attributes.role === 'button' ||
    el.attributes.role === 'link' ||
    el.attributes.role === 'tab' ||
    el.attributes.role === 'menuitem' ||
    (el.tagName === 'div' && el.attributes.onclick) ||
    (el.tagName === 'span' && el.attributes.onclick)
  );
  
  for (const element of interactiveElements) {
    const issues_found = [];
    
    // Check for negative tabindex on interactive elements
    if (element.attributes.tabindex === '-1' && 
        isInteractiveElement(element.tagName)) {
      issues_found.push({
        issue: 'negative_tabindex',
        description: 'Interactive element has tabindex="-1", making it unreachable via keyboard'
      });
    }
    
    // Check for custom interactive elements without proper keyboard support
    if ((element.tagName === 'div' || element.tagName === 'span') && 
        !element.attributes.tabindex && 
        (element.attributes.role === 'button' || element.attributes.role === 'link')) {
      issues_found.push({
        issue: 'missing_tabindex',
        description: 'Custom interactive element lacks tabindex, making it unreachable via keyboard'
      });
    }
    
    // Check for buttons/links without proper role
    if ((element.tagName === 'div' || element.tagName === 'span') && 
        !element.attributes.role &&
        element.textContent && 
        element.textContent.toLowerCase().includes('click')) {
      issues_found.push({
        issue: 'missing_role',
        description: 'Clickable element lacks proper ARIA role'
      });
    }
    
    // If issues found, create issue object
    if (issues_found.length > 0) {
      const issue = {
        type: 'keyboard_accessibility',
        severity: 'critical',
        element: element.tagName,
        location: element.id ? `#${element.id}` : (element.className ? `.${element.className.split(' ')[0]}` : element.tagName),
        description: issues_found.map(i => i.description).join('; '),
        currentCode: generateElementCode(element),
        wcagCriteria: 'WCAG 2.1 Level A - 2.1.1 Keyboard'
      };
      
      // Generate AI suggestion
      try {
        const prompt = `An interactive element has keyboard accessibility issues:
        - Element: ${element.tagName}
        - Role: ${element.attributes.role || 'none'}
        - Tabindex: ${element.attributes.tabindex || 'not set'}
        - Issues: ${issues_found.map(i => i.issue).join(', ')}
        
        Suggest how to fix these keyboard accessibility issues with proper HTML/ARIA attributes.
        Provide the corrected code.`;
        
        const suggestion = await generateAISuggestion(prompt);
        issue.aiSuggestion = suggestion.trim();
        issue.fixedCode = suggestion.trim();
      } catch (error) {
        issue.aiSuggestion = generateDefaultFix(element, issues_found);
        issue.fixedCode = generateDefaultFix(element, issues_found);
      }
      
      issues.push(issue);
    }
  }
  
  // Check for skip navigation link
  const hasSkipLink = elementsWithStyles.some(el => 
    el.tagName === 'a' && 
    el.attributes.href && 
    (el.attributes.href.startsWith('#') || el.attributes.href.includes('skip'))
  );
  
  if (!hasSkipLink) {
    issues.push({
      type: 'missing_skip_link',
      severity: 'warning',
      element: 'body',
      location: 'Page header',
      description: 'Page is missing a "skip to main content" link for keyboard users',
      currentCode: '<body>',
      aiSuggestion: 'Add a skip navigation link at the beginning of the page',
      fixedCode: '<a href="#main-content" class="skip-link">Skip to main content</a>',
      wcagCriteria: 'WCAG 2.1 Level A - 2.4.1 Bypass Blocks'
    });
  }
  
  return issues;
};

/**
 * Generate element code snippet
 */
const generateElementCode = (element) => {
  const attrs = [];
  
  if (element.attributes.id) attrs.push(`id="${element.attributes.id}"`);
  if (element.className) attrs.push(`class="${element.className}"`);
  if (element.attributes.role) attrs.push(`role="${element.attributes.role}"`);
  if (element.attributes.tabindex) attrs.push(`tabindex="${element.attributes.tabindex}"`);
  if (element.attributes.href) attrs.push(`href="${element.attributes.href}"`);
  
  const attrString = attrs.length > 0 ? ' ' + attrs.join(' ') : '';
  const content = element.textContent ? element.textContent.substring(0, 30) + '...' : '';
  
  return `<${element.tagName}${attrString}>${content}</${element.tagName}>`;
};

/**
 * Generate default fix suggestion
 */
const generateDefaultFix = (element, issues_found) => {
  const attrs = [];
  
  if (element.attributes.id) attrs.push(`id="${element.attributes.id}"`);
  if (element.className) attrs.push(`class="${element.className}"`);
  
  // Add appropriate fixes
  if (issues_found.some(i => i.issue === 'missing_tabindex')) {
    attrs.push('tabindex="0"');
  }
  
  if (issues_found.some(i => i.issue === 'missing_role')) {
    attrs.push('role="button"');
  }
  
  if (issues_found.some(i => i.issue === 'negative_tabindex')) {
    attrs.push('tabindex="0"');
  }
  
  // Add keyboard event handler suggestion
  attrs.push('onkeypress="handleKeyPress(event)"');
  
  const attrString = attrs.length > 0 ? ' ' + attrs.join(' ') : '';
  const content = element.textContent ? element.textContent.substring(0, 30) + '...' : '';
  
  return `<${element.tagName}${attrString}>${content}</${element.tagName}>`;
};

// Made with Bob
