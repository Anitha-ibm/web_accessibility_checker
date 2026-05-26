/**
 * Convert hex color to RGB
 */
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

/**
 * Convert RGB string to object
 */
export const rgbStringToObject = (rgb) => {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (match) {
    return {
      r: parseInt(match[1]),
      g: parseInt(match[2]),
      b: parseInt(match[3])
    };
  }
  return null;
};

/**
 * Calculate relative luminance
 */
export const getLuminance = (rgb) => {
  const { r, g, b } = rgb;
  const [rs, gs, bs] = [r, g, b].map(val => {
    val = val / 255;
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

/**
 * Calculate contrast ratio between two colors
 */
export const getContrastRatio = (color1, color2) => {
  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * Check if contrast ratio meets WCAG standards
 */
export const meetsWCAGStandards = (ratio, isLargeText = false) => {
  const aaThreshold = isLargeText ? 3 : 4.5;
  const aaaThreshold = isLargeText ? 4.5 : 7;
  
  return {
    aa: ratio >= aaThreshold,
    aaa: ratio >= aaaThreshold,
    ratio: ratio.toFixed(2)
  };
};

/**
 * Parse color from various formats
 */
export const parseColor = (colorString) => {
  if (!colorString) return null;
  
  colorString = colorString.trim();
  
  // Hex color
  if (colorString.startsWith('#')) {
    return hexToRgb(colorString);
  }
  
  // RGB/RGBA color
  if (colorString.startsWith('rgb')) {
    return rgbStringToObject(colorString);
  }
  
  // Named colors (basic set)
  const namedColors = {
    'white': { r: 255, g: 255, b: 255 },
    'black': { r: 0, g: 0, b: 0 },
    'red': { r: 255, g: 0, b: 0 },
    'green': { r: 0, g: 128, b: 0 },
    'blue': { r: 0, g: 0, b: 255 },
    'yellow': { r: 255, g: 255, b: 0 },
    'gray': { r: 128, g: 128, b: 128 },
    'grey': { r: 128, g: 128, b: 128 }
  };
  
  return namedColors[colorString.toLowerCase()] || null;
};

/**
 * Determine if text is considered "large" according to WCAG standards
 * Large text is 18pt (24px) or larger, or 14pt (18.66px) or larger if bold
 */
export const isLargeText = (fontSize, fontWeight) => {
  // Parse font size to pixels
  let sizeInPx = 16; // Default browser font size
  
  if (fontSize) {
    const sizeMatch = fontSize.match(/(\d+\.?\d*)(px|pt|em|rem)?/);
    if (sizeMatch) {
      const value = parseFloat(sizeMatch[1]);
      const unit = sizeMatch[2] || 'px';
      
      switch (unit) {
        case 'px':
          sizeInPx = value;
          break;
        case 'pt':
          sizeInPx = value * 1.333; // 1pt = 1.333px
          break;
        case 'em':
        case 'rem':
          sizeInPx = value * 16; // Assuming 16px base
          break;
      }
    }
  }
  
  // Parse font weight
  const weight = fontWeight ? parseInt(fontWeight) || 400 : 400;
  const isBold = weight >= 700;
  
  // WCAG criteria: 18pt (24px) or 14pt (18.66px) bold
  if (isBold) {
    return sizeInPx >= 18.66;
  } else {
    return sizeInPx >= 24;
  }
};

/**
 * Suggest better color with improved contrast
 */
export const suggestBetterColor = (foreground, background, targetRatio = 4.5) => {
  const bgLum = getLuminance(background);
  
  // If background is dark, suggest lighter foreground
  if (bgLum < 0.5) {
    return { r: 255, g: 255, b: 255 }; // White
  } else {
    return { r: 0, g: 0, b: 0 }; // Black
  }
};

// Made with Bob
