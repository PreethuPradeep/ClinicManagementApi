const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");

const {
  registerPatient,
  updatePatient,
  getPatientById,
  listAllPatients,
  deactivatePatient
} = require('../controllers/patientController');

// Validation middleware
const validatePatientRegistration = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters long'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('phone').trim().isLength({ min: 10 }).withMessage('Phone number must be at least 10 digits'),
  body('dateOfBirth').isISO8601().withMessage('Please provide a valid date of birth'),
  body('gender').isIn(['male', 'female', 'other']).withMessage('Gender must be male, female, or other'),
  body('bloodGroup').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood group')
];

const validatePatientUpdate = [
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters long'),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
  body('phone').optional().trim().isLength({ min: 10 }).withMessage('Phone number must be at least 10 digits'),
  body('dateOfBirth').optional().isISO8601().withMessage('Please provide a valid date of birth'),
  body('gender').optional().isIn(['male', 'female', 'other']).withMessage('Gender must be male, female, or other'),
  body('bloodGroup').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood group')
];

// Routes


// Register Patient: POST /api/patients
router.post('/register',authenticateToken, authorizeRoles("3"), validatePatientRegistration, registerPatient);

// Update Patient Information: PUT /api/patients/{patientId}
router.put('/update/:patientId',authenticateToken, authorizeRoles('3'), validatePatientUpdate, updatePatient);

// Get Patient by ID: GET /api/patients/{patientId}
router.get('/getPatientsById/:patientId',authenticateToken, authorizeRoles(["3","2"]), getPatientById);

// List All Patients: GET /api/patients
router.get('/getAllPatients',authenticateToken, authorizeRoles(["2","3"]), listAllPatients);

// Deactivate Patient: PATCH /api/patients/{patientId}/deactivate
router.patch('/deactivate/:patientId',authenticateToken, authorizeRoles("3"), deactivatePatient);

module.exports = router; 