import { generateAISuggestion } from '../config/gemini.js';

/**
 * Check for missing labels on form inputs
 */
export const checkLabels = async (elementsWithStyles, $) => {
  const issues = [];
  
  // Filter form input elements
  const formInputs = elementsWithStyles.filter(el => 
    ['input', 'select', 'textarea'].includes(el.tagName) &&
    el.attributes.type !== 'hidden' &&
    el.attributes.type !== 'submit' &&
    el.attributes.type !== 'button'
  );
  
  for (const input of formInputs) {
    const hasLabel = hasAssociatedLabel(input, elementsWithStyles);
    const hasAriaLabel = input.attributes.ariaLabel;
    const hasAriaLabelledby = input.attributes.ariaLabelledby;
    const hasTitle = input.attributes.title;
    const inputType = input.attributes.type || 'text';
    const inputName = input.attributes.name || 'unnamed';
    const inputId = input.attributes.id || '';
    
    // Check if input has any form of label
    if (!hasLabel && !hasAriaLabel && !hasAriaLabelledby && !hasTitle) {
      const issue = {
        type: 'missing_label',
        severity: 'critical',
        element: input.tagName,
        location: inputId ? `#${inputId}` : `${input.tagName}[name="${inputName}"]`,
        description: 'Form input is missing an accessible label',
        currentCode: generateInputCode(input),
        wcagCriteria: 'WCAG 2.1 Level A - 1.3.1 Info and Relationships, 3.3.2 Labels or Instructions'
      };
      
      // Generate AI suggestion for label
      try {
        const prompt = `A form input element needs an accessible label:
        - Element type: ${input.tagName}
        - Input type: ${inputType}
        - Name attribute: ${inputName}
        
        Suggest an appropriate label text and show how to implement it using a <label> element.
        Provide the complete HTML code with the label properly associated with the input.`;
        
        const suggestion = await generateAISuggestion(prompt);
        issue.aiSuggestion = suggestion.trim();
        issue.fixedCode = suggestion.trim();
      } catch (error) {
        const labelText = generateDefaultLabel(inputType, inputName);
        issue.aiSuggestion = `Add a label: "${labelText}"`;
        issue.fixedCode = `<label for="${inputId || 'input-id'}">${labelText}</label>\n${generateInputCode(input, inputId || 'input-id')}`;
      }
      
      issues.push(issue);
    }
  }
  
  return issues;
};

/**
 * Check if input has an associated label
 */
const hasAssociatedLabel = (input, allElements) => {
  const inputId = input.attributes.id;
  
  if (!inputId) {
    return false;
  }
  
  // Check if there's a label with matching 'for' attribute
  const hasMatchingLabel = allElements.some(el => 
    el.tagName === 'label' && el.attributes.for === inputId
  );
  
  return hasMatchingLabel;
};

/**
 * Generate input code snippet
 */
const generateInputCode = (input, newId = null) => {
  const id = newId || input.attributes.id || '';
  const type = input.attributes.type || 'text';
  const name = input.attributes.name || '';
  const tagName = input.tagName;
  
  if (tagName === 'textarea') {
    return `<textarea${id ? ` id="${id}"` : ''}${name ? ` name="${name}"` : ''}></textarea>`;
  } else if (tagName === 'select') {
    return `<select${id ? ` id="${id}"` : ''}${name ? ` name="${name}"` : ''}></select>`;
  } else {
    return `<input type="${type}"${id ? ` id="${id}"` : ''}${name ? ` name="${name}"` : ''} />`;
  }
};

/**
 * Generate default label text based on input type and name
 */
const generateDefaultLabel = (inputType, inputName) => {
  const typeLabels = {
    'email': 'Email Address',
    'password': 'Password',
    'tel': 'Phone Number',
    'url': 'Website URL',
    'search': 'Search',
    'date': 'Date',
    'time': 'Time',
    'number': 'Number',
    'checkbox': 'Checkbox',
    'radio': 'Radio Option'
  };
  
  if (typeLabels[inputType]) {
    return typeLabels[inputType];
  }
  
  // Try to generate from name attribute
  if (inputName && inputName !== 'unnamed') {
    return inputName
      .replace(/[-_]/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .trim()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
  
  return 'Input Field';
};

// Made with Bob
