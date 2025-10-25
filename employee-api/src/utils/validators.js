const { body, validationResult } = require('express-validator');

const validateEmployee = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Must be a valid email'),
  body('phone').optional().isMobilePhone().withMessage('Must be a valid phone number'),
  body('position').optional().notEmpty().withMessage('Position cannot be empty'),
  body('department').optional().notEmpty().withMessage('Department cannot be empty'),
  body('salary').optional().isNumeric().withMessage('Salary must be a number'),
];

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  validateEmployee,
  validateRequest,
};