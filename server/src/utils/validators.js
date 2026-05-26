/**
 * Validate URL format
 */
export const isValidUrl = (urlString) => {
  try {
    const url = new URL(urlString);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (error) {
    return false;
  }
};

/**
 * Check if element is interactive
 */
export const isInteractiveElement = (tagName) => {
  const interactiveElements = [
    'a', 'button', 'input', 'select', 'textarea', 
    'details', 'summary', 'audio', 'video'
  ];
  return interactiveElements.includes(tagName.toLowerCase());
};

/**
 * Check if text is considered large (WCAG definition)
 */
export const isLargeText = (fontSize, fontWeight) => {
  const size = parseFloat(fontSize);
  const weight = parseInt(fontWeight) || 400;
  
  // 18pt (24px) or larger
  // 14pt (18.66px) or larger if bold (700+)
  return size >= 24 || (size >= 18.66 && weight >= 700);
};

/**
 * Sanitize HTML for safe display
 */
export const sanitizeHtml = (html) => {
  return html
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"')
    .replace(/'/g, '&#039;');
};

/**
 * Extract domain from URL
 */
export const extractDomain = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch (error) {
    return 'unknown';
  }
};

// Made with Bob
