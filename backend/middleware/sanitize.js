import { body, query, param } from 'express-validator';

// XSS protection and input sanitization
export const sanitizeInput = (fields) => {
  const sanitizers = [];
  
  fields.forEach(field => {
    // Sanitize body fields
    if (field.in === 'body') {
      sanitizers.push(
        body(field.name)
          .trim()
          .escape()
          .isLength({ max: field.maxLength || 500 })
      );
    }
    
    // Sanitize query parameters
    if (field.in === 'query') {
      sanitizers.push(
        query(field.name)
          .trim()
          .escape()
          .isLength({ max: field.maxLength || 100 })
      );
    }
    
    // Sanitize URL parameters
    if (field.in === 'param') {
      sanitizers.push(
        param(field.name)
          .trim()
          .escape()
      );
    }
  });
  
  return sanitizers;
};

// Common sanitization patterns
export const sanitize = {
  // User input sanitization
  user: [
    body('name').trim().escape().isLength({ min: 2, max: 50 }),
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }).trim(),
  ],
  
  // Donation input sanitization
  donation: [
    body('title').trim().escape().isLength({ max: 200 }),
    body('description').trim().escape().isLength({ max: 1000 }),
    body('recipient').trim().escape().isLength({ max: 100 }),
    body('location').trim().escape().isLength({ max: 100 }),
    body('quantity').isInt({ min: 1, max: 1000 }),
  ],
  
  // Generic text sanitization
  text: (fieldName, maxLength = 500) => [
    body(fieldName).trim().escape().isLength({ max: maxLength })
  ],
  
  // ID validation
  id: (fieldName = 'id') => [
    param(fieldName).isMongoId().withMessage('Invalid ID format')
  ]
};