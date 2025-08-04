const express = require('express');
const router = express.Router();
const admCtrl = require('../controllers/adminController');
const {authenticateToken,authorizeRoles}=require("../controllers/authController");
const {staffValidator,updateStaffValidator} = require("../validation/staffValidator");
const { loginValidator, passwordResetValidator } = require("../validation/authValidator");
const validator = require('../validation/validator');

router.use(authenticateToken);
router.use(authorizeRoles(1));

// All routes below require authentication + admin access

router.post('/addStaff',authenticateToken,authorizeRoles("1"),staffValidator, validator, admCtrl.addStaff);
router.get('/getAllStaff',authenticateToken,authorizeRoles("1"), validator, admCtrl.getAllStaff);
router.patch('/updateStaff/:id',authenticateToken,authorizeRoles("1"),updateStaffValidator, validator, admCtrl.updateStaff);
router.put('/deactivateStaff/:id',authenticateToken,authorizeRoles("1"), validator, admCtrl.deactivateStaff);
router.put('/resetPassword/:staffId',authenticateToken,authorizeRoles("1"), validator, admCtrl.resetPassword);
router.get('/getStaffById/:id',authenticateToken,authorizeRoles("1"),validator, admCtrl.getStaffById)

module.exports = router;
