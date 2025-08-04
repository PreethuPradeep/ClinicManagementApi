const express = require('express');
const router = express.Router();
const consultationController = require('../controllers/consultationController');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");


// All routes require authentication and doctor role


// Consultation Notes Routes
router.post('/',authenticateToken,authorizeRoles("2"), consultationController.addConsultationNote);
router.put('/:consultationId',authenticateToken,authorizeRoles("2"), consultationController.updateConsultationNote);
router.get('/appointment/:appointmentId',authenticateToken,authorizeRoles("2"), consultationController.getConsultationByAppointmentId);
router.get('/doctor/:doctorId',authenticateToken,authorizeRoles("2"), consultationController.listConsultationsByDoctor);

// Consultation History Routes
router.get('/patient/:patientId',authenticateToken,authorizeRoles("2"), consultationController.listConsultationHistoryByPatient);
router.get('/doctor/:doctorId/history',authenticateToken,authorizeRoles("2"), consultationController.listConsultationHistoryByDoctor);
router.get('/history/appointment/:appointmentId',authenticateToken,authorizeRoles("2"), consultationController.getConsultationHistoryByAppointmentId);

module.exports = router; 