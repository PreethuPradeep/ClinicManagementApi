const jwt = require('jsonwebtoken');
const Staff = require("../models/Staff");

exports.authorizeRoles = (allowedRoles) => {
  return (req, res, next) => {
    console.log("🔐 In authorizeRoles middleware");
    console.log("👉 req.staff =", req.staff);

    if (!req.staff || req.staff.roleId === undefined) {
      return res.status(401).json({ message: 'Unauthorized: Staff info missing or incomplete' });
    }

    const staffRole = req.staff.roleId.toString();
    const allowed = Array.isArray(allowedRoles)
      ? allowedRoles.map(r => r.toString())
      : [allowedRoles.toString()];

    console.log("✅ staffRole =", staffRole);
    console.log("✅ allowed =", allowed);

    if (!allowed.includes(staffRole)) {
      return res.status(403).json({ message: 'Forbidden: You do not have access to this resource.' });
    }

    next();
  };
};


exports.authenticateToken = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  console.log("Incoming token:", token);

  if (!token) {
    return res.status(401).json({ message: "Access Denied: No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded);

    let staff; // Declare it at the top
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
      staff = await Staff.findOne({
        email: decoded.email,
        staffId: decoded.staffId,
        roleId: parseInt(decoded.roleId)
      });


      if (!staff) {
        console.log(" No staff found for email:", decoded.email);
        return res.status(401).json({ message: "Invalid token: staff not found" });
      }
      if (!staff.roleId) {
        console.log("staff.roleId is missing from DB staff:", staff);
      }

      console.log("Raw staff.roleId:", staff.roleId, typeof staff.roleId);
      staffData = {
        staffId: staff.staffId,
        roleId: staff.roleId !== undefined ? staff.roleId.toString() : undefined,
        email: staff.email,
        name: staff.name,
        id: staff._id.toString(),
      };

    }

    req.staff = staffData;
    console.log("req.staff in authenticateToken:", req.staff);
    next();

  } catch (error) {
    console.error("Auth Error:", error.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
