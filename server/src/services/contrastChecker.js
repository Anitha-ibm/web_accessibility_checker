import { parseColor, getContrastRatio, meetsWCAGStandards, isLargeText } from '../utils/colorUtils.js';
import { generateAISuggestion } from '../config/gemini.js';

/**
 * Check color contrast ratios for text elements
 */
export const checkContrast = async (elementsWithStyles) => {
  const issues = [];
  
  // Filter text elements that are visible
  const textElements = elementsWithStyles.filter(el => 
    el.hasTextContent && 
    el.isVisible && 
    el.styles.display !== 'none' &&
    el.styles.visibility !== 'hidden' &&
    parseFloat(el.styles.opacity) > 0
  );
  
  for (const element of textElements) {
    const foregroundColor = parseColor(element.styles.color);
    const backgroundColor = parseColor(element.styles.backgroundColor);
    
    // Skip if we can't parse colors
    if (!foregroundColor || !backgroundColor) {
      continue;
    }
    
    // Skip if background is transparent (would need parent background)
    if (backgroundColor.r === 0 && backgroundColor.g === 0 && backgroundColor.b === 0 && 
        element.styles.backgroundColor.includes('rgba') && element.styles.backgroundColor.includes('0)')) {
      continue;
    }
    
    const ratio = getContrastRatio(foregroundColor, backgroundColor);
    const isLarge = isLargeText(element.styles.fontSize, element.styles.fontWeight);
    const standards = meetsWCAGStandards(ratio, isLarge);
    
    // If contrast doesn't meet AA standards
    if (!standards.aa) {
      const issue = {
        type: 'low_contrast',
        severity: 'critical',
        element: element.tagName,
        location: element.id ? `#${element.id}` : (element.className ? `.${element.className.split(' ')[0]}` : element.tagName),
        description: `Text has insufficient contrast ratio: ${standards.ratio}:1 (minimum ${isLarge ? '3:1' : '4.5:1'} required)`,
        currentCode: `color: ${element.styles.color}; background-color: ${element.styles.backgroundColor};`,
        contrastRatio: standards.ratio,
        meetsAA: standards.aa,
        meetsAAA: standards.aaa,
        isLargeText: isLarge,
        wcagCriteria: 'WCAG 2.1 Level AA - 1.4.3 Contrast (Minimum)'
      };
      
      // Generate AI suggestion for better colors
      try {
        const prompt = `A text element has low contrast. Current colors:
        - Foreground: ${element.styles.color}
        - Background: ${element.styles.backgroundColor}
        - Current ratio: ${standards.ratio}:1
        - Required ratio: ${isLarge ? '3:1' : '4.5:1'}
        
        Suggest better color combinations that meet WCAG AA standards while maintaining visual appeal.
        Provide the suggestion in this format:
        color: [color]; background-color: [color];`;
        
        const suggestion = await generateAISuggestion(prompt);
        issue.aiSuggestion = suggestion.trim();
        issue.fixedCode = suggestion.trim();
      } catch (error) {
        // Fallback suggestion
        const bgLuminance = (backgroundColor.r * 0.299 + backgroundColor.g * 0.587 + backgroundColor.b * 0.114) / 255;
        if (bgLuminance > 0.5) {
          issue.aiSuggestion = 'Use darker text color for better contrast';
          issue.fixedCode = 'color: #000000; background-color: ' + element.styles.backgroundColor + ';';
        } else {
          issue.aiSuggestion = 'Use lighter text color for better contrast';
          issue.fixedCode = 'color: #FFFFFF; background-color: ' + element.styles.backgroundColor + ';';
        }
      }
      
      issues.push(issue);
    }
  }
  
  // Limit to first 20 issues to avoid overwhelming results
  return issues.slice(0, 20);
};

// Made with Bob
