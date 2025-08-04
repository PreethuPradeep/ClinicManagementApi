const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");
const {
  scheduleAppointment,
  updateAppointment,
  getAppointmentById,
  listAppointmentsByDate,
  cancelAppointment,
  listAppointmentsByPatient,
  listAppointmentsByDoctor
} = require('../controllers/appointmentController');

// Validation middleware
const validateAppointmentSchedule = [
  body('patientId').isMongoId().withMessage('Valid patient ID is required'),
  body('doctorId').isMongoId().withMessage('Valid doctor ID is required'),
  body('appointmentDate').isISO8601().withMessage('Please provide a valid appointment date'),
  body('appointmentTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Please provide a valid time in HH:MM format'),
  body('duration').optional().isInt({ min: 15, max: 120 }).withMessage('Duration must be between 15 and 120 minutes'),
  body('type').optional().isIn(['consultation', 'follow-up', 'emergency', 'routine']).withMessage('Invalid appointment type'),
  body('reason').trim().isLength({ min: 5 }).withMessage('Reason must be at least 5 characters long'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority level')
];

const validateAppointmentUpdate = [
  body('patientId').optional().isMongoId().withMessage('Valid patient ID is required'),
  body('doctorId').optional().isMongoId().withMessage('Valid doctor ID is required'),
  body('appointmentDate').optional().isISO8601().withMessage('Please provide a valid appointment date'),
  body('appointmentTime').optional().matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Please provide a valid time in HH:MM format'),
  body('duration').optional().isInt({ min: 15, max: 120 }).withMessage('Duration must be between 15 and 120 minutes'),
  body('type').optional().isIn(['consultation', 'follow-up', 'emergency', 'routine']).withMessage('Invalid appointment type'),
  body('reason').optional().trim().isLength({ min: 5 }).withMessage('Reason must be at least 5 characters long'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority level')
];

const validateAppointmentCancellation = [
  body('cancellationReason').trim().isLength({ min: 5 }).withMessage('Cancellation reason must be at least 5 characters long')
];

// Routes

// Schedule Appointment: POST /api/appointments
router.post('/addAppointment',authenticateToken,authorizeRoles("3"),validateAppointmentSchedule, scheduleAppointment);

// Update Appointment: PUT /api/appointments/{appointmentId}
router.put('/update/:appointmentId',authenticateToken,authorizeRoles("3"), validateAppointmentUpdate, updateAppointment);

// Get Appointment by ID: GET /api/appointments/{appointmentId}
router.get('/getById/:appointmentId',authenticateToken,authorizeRoles("3"), getAppointmentById);

// List Appointments by Date: GET /api/appointments?date={appointmentDate}
router.get('/getAll/',authenticateToken,authorizeRoles("3"), listAppointmentsByDate);

// Cancel Appointment: PATCH /api/appointments/{appointmentId}/cancel
router.patch('/:appointmentId/cancel',authenticateToken,authorizeRoles("3"), validateAppointmentCancellation, cancelAppointment);

// List Appointments by Patient: GET /api/appointments/patient/{patientId}
router.get('/patient/:patientId',authenticateToken,authorizeRoles("3"),listAppointmentsByPatient);

// List Appointments by Doctor: GET /api/appointments/doctor/{doctorId}
router.get('/doctor/:doctorId',authenticateToken,authorizeRoles("3"), listAppointmentsByDoctor);



module.exports = router; 