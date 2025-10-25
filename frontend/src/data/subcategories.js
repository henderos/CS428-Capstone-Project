// Common examples that can be reused across subcategories
const commonExamples = [
  {
    title: 'Example Implementation',
    description: 'A typical implementation approach for this control.',
    details: 'This might include specific steps, tools, or processes that would be involved in implementing this control.'
  },
  {
    title: 'Documentation Example',
    description: 'How this control might be documented in your security program.',
    details: 'Example documentation structure or evidence that would demonstrate this control is in place.'
  }
];

// Function to create subcategories with consistent structure
const createSubcategories = (prefix, count, categoryName) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix.toLowerCase()}-${i + 1}`,
    code: `${prefix}.${String(i + 1).padStart(2, '0')}`,
    name: `${categoryName} Subcategory #${i + 1}`,
    definition: `Description for ${categoryName.toLowerCase()} subcategory #${i + 1} will be added here.`,
    examples: [...commonExamples] // Shallow copy of common examples
  }));
};

// Export subcategories for each NIST CSF function
export const GOVERN_SUBCATEGORIES = createSubcategories('GV', 5, 'Governance');
export const IDENTIFY_SUBCATEGORIES = createSubcategories('ID', 5, 'Identify');
export const PROTECT_SUBCATEGORIES = createSubcategories('PR', 5, 'Protect');
export const DETECT_SUBCATEGORIES = createSubcategories('DE', 5, 'Detect');
export const RESPOND_SUBCATEGORIES = createSubcategories('RS', 5, 'Respond');
export const RECOVER_SUBCATEGORIES = createSubcategories('RC', 5, 'Recover');

// Helper to get all subcategories
export const getAllSubcategories = () => ({
  govern: GOVERN_SUBCATEGORIES,
  identify: IDENTIFY_SUBCATEGORIES,
  protect: PROTECT_SUBCATEGORIES,
  detect: DETECT_SUBCATEGORIES,
  respond: RESPOND_SUBCATEGORIES,
  recover: RECOVER_SUBCATEGORIES
});

// Helper to get subcategories by function
export const getSubcategoriesByFunction = (func) => {
  const funcMap = {
    'govern': GOVERN_SUBCATEGORIES,
    'identify': IDENTIFY_SUBCATEGORIES,
    'protect': PROTECT_SUBCATEGORIES,
    'detect': DETECT_SUBCATEGORIES,
    'respond': RESPOND_SUBCATEGORIES,
    'recover': RECOVER_SUBCATEGORIES
  };
  return funcMap[func.toLowerCase()] || [];
};
