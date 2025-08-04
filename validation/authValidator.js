const { body } = require('express-validator');

const loginValidator = [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').notEmpty().withMessage('Password is required'),
    body('roleId').isInt({ min: 1, max: 5 }).withMessage('Role ID must be between 1 and 5')
];

const changePasswordValidator = [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters long')
];


module.exports = { loginValidator, changePasswordValidator };

