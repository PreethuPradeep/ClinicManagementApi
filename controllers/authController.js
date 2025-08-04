const jwt = require('jsonwebtoken');
const Staff = require("../models/Staff");

exports.authorizeRoles = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.staff || req.staff.roleId === undefined) {
      return res.status(401).json({ message: 'Unauthorized: Staff info missing or incomplete' });
    }

    const staffRole = req.staff.roleId.toString();
    const allowed = Array.isArray(allowedRoles)
      ? allowedRoles.map(r => r.toString())
      : [allowedRoles.toString()];

    if (!allowed.includes(staffRole)) {
      return res.status(403).json({ message: 'Forbidden: You do not have access to this resource.' });
    }

    next();
  };
};


exports.authenticateToken = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "Access Denied: No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let staffData;

    if (
      decoded.email === process.env.ADMIN_EMAIL &&
      decoded.roleId === process.env.ADMIN_ROLE_ID
    ) {
      staffData = {
        staffId: 'ADMIN',
        roleId: process.env.ADMIN_ROLE_ID,
        email: process.env.ADMIN_EMAIL,
        name: 'Admin',
      };
    } else {
      const staff = await Staff.findOne({
        email: decoded.email,
        staffId: decoded.staffId,
        roleId: parseInt(decoded.roleId)
      }).lean(); 


      if (!staff) {
        return res.status(401).json({ message: "Invalid token: staff not found" });
      }

      staffData = {
        staffId: staff.staffId,
        roleId: staff.roleId.toString(),
        email: staff.email,
        name: staff.name,
        id: staff._id.toString(),
      };
    }

    req.staff = staffData;
    next();

  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

exports.changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const staffId = req.staff.id; // Get the user's ID from the JWT token

    try {
        // Find the staff member in the database
        const staff = await Staff.findById(staffId);
        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        // Compare the provided current password with the one in the database
        const isMatch = await bcryptjs.compare(currentPassword, staff.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Incorrect current password' });
        }

        // Hash the new password
        const hashedPassword = await bcryptjs.hash(newPassword, 10);

        // Update the password in the database
        staff.password = hashedPassword;
        await staff.save();

        res.status(200).json({ message: 'Password changed successfully' });
    } catch (error) {
        console.error("Error changing password:", error);
        res.status(500).json({ message: 'Server error' });
    }
};