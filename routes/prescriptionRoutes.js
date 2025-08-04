const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');
const labTestController = require('../controllers/labTestController');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");


// All routes require authentication and doctor role


// Medicine Prescription Routes
router.post('/medicine',authenticateToken,authorizeRoles("2","4"), prescriptionController.createMedicinePrescription);
router.put('/medicine/:prescriptionId',authenticateToken,authorizeRoles("2","4"), prescriptionController.updateMedicinePrescription);
router.patch('/medicine/:prescriptionId/deactivate',authenticateToken,authorizeRoles("2","4"), prescriptionController.deactivatePrescription);
router.get('/medicine/appointment/:appointmentId',authenticateToken,authorizeRoles("4"), prescriptionController.getPrescriptionsByAppointmentId);
router.get('/medicine/patient/:patientId',authenticateToken,authorizeRoles("4"), prescriptionController.listPrescriptionsByPatient);
router.get('/medicine/doctor/:doctorId',authenticateToken,authorizeRoles("2","4"), prescriptionController.listPrescriptionsByDoctor);
router.get('/medicine/:prescriptionId',authenticateToken,authorizeRoles("4"), prescriptionController.getPrescriptionById);

// Lab Test Prescription Routes
router.post('/labtest',authenticateToken,authorizeRoles("5"), labTestController.createLabTestPrescription);
router.put('/labtest/:prescriptionId',authenticateToken,authorizeRoles("5"), labTestController.updateLabTestPrescription);
router.patch('/labtest/:prescriptionId/deactivate',authenticateToken,authorizeRoles("5"), labTestController.deactivateLabTestPrescription);
router.get('/labtest/appointment/:appointmentId',authenticateToken,authorizeRoles("5"), labTestController.getLabTestPrescriptionByAppointmentId);
router.get('/labtest/patient/:patientId',authenticateToken,authorizeRoles("5"), labTestController.listLabTestPrescriptionsByPatient);
router.get('/labtest/doctor/:doctorId',authenticateToken,authorizeRoles("5"), labTestController.listLabTestPrescriptionsByDoctor);
router.get('/labtest/:prescriptionId',authenticateToken,authorizeRoles("5"), labTestController.getLabTestPrescriptionById);

module.exports = router; 