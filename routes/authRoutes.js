const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authController=require('../controllers/authController');
const {authenticateToken}=require("../controllers/authController");
const {changePasswordValidator}=require('../validation/authValidator');
const validator=require('../validation/validator');


router.post('/login', adminController.login);
router.put('/changePassword', authenticateToken, changePasswordValidator, validator, authController.changePassword);
module.exports = router; 