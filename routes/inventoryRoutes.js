const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");

// All routes require authentication and pharmacist role


// Medicine Inventory Management Routes
router.post('/medicine',authenticateToken,authorizeRoles("4"), inventoryController.addInventoryItem);
router.put('/medicine/:medicineStockId',authenticateToken,authorizeRoles("4"), inventoryController.updateInventoryQuantity);
router.get('/medicine/:medicineId',authenticateToken,authorizeRoles("4"), inventoryController.getInventoryByMedicineId);
router.get('/medicine',authenticateToken,authorizeRoles("4"), inventoryController.listAllInventoryItems);
router.patch('/medicine/:medicineStockId/flag-low',authenticateToken,authorizeRoles("4"), inventoryController.flagLowStock);

module.exports = router;