const express = require('express');
const router = express.Router();
const labResultController = require('../controllers/labResultController');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");

// All routes require authentication


// Lab Result Routes by Appointment/Patient (must come before /:labResultId)
router.get('/appointment/:appointmentId',authenticateToken,authorizeRoles("5"), labResultController.getLabResultsByAppointmentId);
router.get('/patient/:patientId',authenticateToken,authorizeRoles("5"), labResultController.getLabResultsByPatientId);

// Lab Technician Specific Routes (must come before /:labResultId)
router.put('/record/:labResultId',authenticateToken,authorizeRoles("5"), labResultController.recordLabTestResult);
router.get('/date-range',authenticateToken,authorizeRoles("5"), labResultController.getLabResultsByDateRange);

// Lab Result Management Routes (Doctor & Admin)
router.post('/',authenticateToken,authorizeRoles("5"), labResultController.createLabResult);
router.get('/',authenticateToken,authorizeRoles("5"), labResultController.listAllLabResults);
router.get('/:labResultId',authenticateToken,authorizeRoles("5"), labResultController.getLabResultById);
router.put('/:labResultId',authenticateToken,authorizeRoles("5"), labResultController.updateLabResult);
router.patch('/:labResultId/deactivate',authenticateToken,authorizeRoles("5"), labResultController.deactivateLabResult);

module.exports = router;
