import { generateAISuggestion } from '../config/gemini.js';

/**
 * Check for missing or inadequate alt text on images
 */
export const checkAltText = async (elementsWithStyles, $) => {
  const issues = [];
  
  // Filter image elements
  const images = elementsWithStyles.filter(el => el.tagName === 'img');
  
  for (const img of images) {
    const alt = img.attributes.alt;
    const src = img.attributes.src;
    
    // Skip if image is decorative (empty alt is acceptable)
    if (alt === '') {
      continue;
    }
    
    // Missing alt attribute
    if (alt === null || alt === undefined) {
      const issue = {
        type: 'missing_alt',
        severity: 'critical',
        element: 'img',
        location: `Image with src: ${src || 'unknown'}`,
        description: 'Image is missing alt attribute',
        currentCode: `<img src="${src || '...'}" />`,
        wcagCriteria: 'WCAG 2.1 Level A - 1.1.1 Non-text Content'
      };
      
      // Generate AI suggestion for alt text
      try {
        const prompt = `Suggest a descriptive alt text for an image with src="${src}". 
        The alt text should be concise (under 125 characters) and describe the image content or purpose.
        Only provide the alt text, nothing else.`;
        
        const suggestion = await generateAISuggestion(prompt);
        issue.aiSuggestion = suggestion.trim();
        issue.fixedCode = `<img src="${src || '...'}" alt="${issue.aiSuggestion}" />`;
      } catch (error) {
        issue.aiSuggestion = 'Descriptive text about the image';
        issue.fixedCode = `<img src="${src || '...'}" alt="Descriptive text about the image" />`;
      }
      
      issues.push(issue);
    }
    // Alt text is too short or generic
    else if (alt.length < 3 || ['image', 'img', 'picture', 'photo'].includes(alt.toLowerCase())) {
      const issue = {
        type: 'inadequate_alt',
        severity: 'warning',
        element: 'img',
        location: `Image with src: ${src || 'unknown'}`,
        description: 'Alt text is too generic or short',
        currentCode: `<img src="${src || '...'}" alt="${alt}" />`,
        wcagCriteria: 'WCAG 2.1 Level A - 1.1.1 Non-text Content'
      };
      
      // Generate AI suggestion for better alt text
      try {
        const prompt = `The current alt text for an image is "${alt}". 
        Suggest a more descriptive and meaningful alt text (under 125 characters).
        Consider the context and purpose of the image.
        Only provide the improved alt text, nothing else.`;
        
        const suggestion = await generateAISuggestion(prompt);
        issue.aiSuggestion = suggestion.trim();
        issue.fixedCode = `<img src="${src || '...'}" alt="${issue.aiSuggestion}" />`;
      } catch (error) {
        issue.aiSuggestion = 'More descriptive text about the image content';
        issue.fixedCode = `<img src="${src || '...'}" alt="More descriptive text about the image content" />`;
      }
      
      issues.push(issue);
    }
  }
  
  return issues;
};

// Made with Bob
