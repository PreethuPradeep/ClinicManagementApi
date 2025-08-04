const express = require('express');
const router = express.Router();
const labTestController = require('../controllers/labTestController');
const labResultController = require('../controllers/labResultController');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");

// All routes require authentication
router.use(authenticateToken);
router.use(authorizeRoles("5"));

// Lab Test Prescription Routes (Doctor & Admin)
router.post('/',authenticateToken,authorizeRoles("2"), labTestController.createLabTestPrescription);
router.put('/:prescriptionId',authenticateToken,authorizeRoles("2"), labTestController.updateLabTestPrescription);
router.get('/:prescriptionId',authenticateToken,authorizeRoles("2"), labTestController.getLabTestPrescriptionById);
router.get('/',authenticateToken,authorizeRoles("2"), labTestController.listLabTestPrescriptionsByDoctor);
router.patch('/:prescriptionId/deactivate',authenticateToken,authorizeRoles("2"), labTestController.deactivateLabTestPrescription);

// Lab Test Prescription Routes by Appointment/Patient
router.get('/appointment/:appointmentId',authenticateToken,authorizeRoles("2"), labTestController.getLabTestPrescriptionByAppointmentId);
router.get('/patient/:patientId',authenticateToken,authorizeRoles("2"), labTestController.listLabTestPrescriptionsByPatient);

// Lab Result Routes (Doctor & Admin)
router.post('/labresult',authenticateToken,authorizeRoles("2"), labResultController.createLabResult);
router.put('/labresult/:labResultId',authenticateToken,authorizeRoles("2"), labResultController.updateLabResult);
router.get('/labresult/:labResultId',authenticateToken,authorizeRoles("2"), labResultController.getLabResultById);
router.get('/labresult',authenticateToken,authorizeRoles("2"), labResultController.listAllLabResults);

// Lab Result Routes by Appointment/Patient
router.get('/labresult/appointment/:appointmentId',authenticateToken,authorizeRoles("2"), labResultController.getLabResultsByAppointmentId);
router.get('/labresult/patient/:patientId',authenticateToken,authorizeRoles("2"), labResultController.getLabResultsByPatientId);

// Lab Technician Specific Routes
router.put('/results/:labResultId',authenticateToken,authorizeRoles("5"), labResultController.recordLabTestResult);
router.get('/results/appointment/:appointmentId',authenticateToken,authorizeRoles("5"), labResultController.getLabResultsByAppointmentId);
router.get('/results',authenticateToken,authorizeRoles("5"), labResultController.getLabResultsByDateRange);
router.patch('/labresult/:labResultId/deactivate',authenticateToken,authorizeRoles("5"), labResultController.deactivateLabResult);

module.exports = router; 