const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");
const {
  generateAppointmentBill,
  updateAppointmentBill,
  getBillByAppointmentId,
  listBillsByDateRange,
  getBillById,
  processPayment
} = require('../controllers/billingController');

// Validation middleware
const validateBillGeneration = [
  body('appointmentId').isMongoId().withMessage('Valid appointment ID is required'),
  body('consultationFee').isFloat({ min: 0 }).withMessage('Consultation fee must be a positive number'),
  body('additionalCharges').optional().isArray().withMessage('Additional charges must be an array'),
  body('additionalCharges.*.description').optional().trim().isLength({ min: 1 }).withMessage('Charge description is required'),
  body('additionalCharges.*.amount').optional().isFloat({ min: 0 }).withMessage('Charge amount must be a positive number'),
  body('discount').optional().isFloat({ min: 0 }).withMessage('Discount must be a positive number'),
  body('tax').optional().isFloat({ min: 0 }).withMessage('Tax must be a positive number'),
  body('paymentMethod').optional().isIn(['cash', 'card', 'insurance', 'online']).withMessage('Invalid payment method'),
  body('dueDate').isISO8601().withMessage('Please provide a valid due date')
];

const validateBillUpdate = [
  body('consultationFee').optional().isFloat({ min: 0 }).withMessage('Consultation fee must be a positive number'),
  body('additionalCharges').optional().isArray().withMessage('Additional charges must be an array'),
  body('additionalCharges.*.description').optional().trim().isLength({ min: 1 }).withMessage('Charge description is required'),
  body('additionalCharges.*.amount').optional().isFloat({ min: 0 }).withMessage('Charge amount must be a positive number'),
  body('discount').optional().isFloat({ min: 0 }).withMessage('Discount must be a positive number'),
  body('tax').optional().isFloat({ min: 0 }).withMessage('Tax must be a positive number'),
  body('paymentMethod').optional().isIn(['cash', 'card', 'insurance', 'online']).withMessage('Invalid payment method'),
  body('paidAmount').optional().isFloat({ min: 0 }).withMessage('Paid amount must be a positive number')
];

const validatePayment = [
  body('amount').isFloat({ min: 0.01 }).withMessage('Payment amount must be greater than 0'),
  body('paymentMethod').isIn(['cash', 'card', 'insurance', 'online']).withMessage('Invalid payment method'),
  body('notes').optional().trim().isLength({ min: 1 }).withMessage('Notes must not be empty if provided')
];

// Routes

// Generate Appointment Bill: POST /api/billing
router.post('/', authenticateToken,authorizeRoles("3"),validateBillGeneration, generateAppointmentBill);

// Update Appointment Bill: PUT /api/billing/{appointmentId}
router.put('/:appointmentId',authenticateToken,authorizeRoles("3"), validateBillUpdate, updateAppointmentBill);

// Get Bill by Appointment ID: GET /api/billing/{appointmentId}
router.get('/:appointmentId',authenticateToken,authorizeRoles("3"), getBillByAppointmentId);

// List Bills by Date Range: GET /api/billing?startDate={startDate}&endDate={endDate}
router.get('/',authenticateToken,authorizeRoles("3"), listBillsByDateRange);

// Get Bill by ID: GET /api/billing/id/{billingId}
router.get('/id/:billingId',authenticateToken,authorizeRoles("3"), getBillById);

// Process Payment: POST /api/billing/{billingId}/payment
router.post('/:billingId/payment',authenticateToken,authorizeRoles("3"), validatePayment, processPayment);

module.exports = router; 