const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");

// All routes require authentication

// Medicine Management Routes (Admin & Pharmacist)
router.post('/',authenticateToken,authorizeRoles("4"), medicineController.addMedicine);
router.put('/:medicineId',authenticateToken,authorizeRoles("4"), medicineController.updateMedicine);
router.get('/:medicineId',authenticateToken,authorizeRoles("4"), medicineController.getMedicineById);
router.get('/',authenticateToken,authorizeRoles("4"), medicineController.listAllMedicines);
router.patch('/:medicineId/deactivate',authenticateToken,authorizeRoles("4"), medicineController.deactivateMedicine);

module.exports = router; 