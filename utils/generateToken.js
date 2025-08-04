const jwt = require("jsonwebtoken");

const generateToken = (staff) => {
  if (!staff || !staff.staffId || !staff.email || !staff.roleId) {
  console.error("Invalid staff object passed to generateToken", staff);
  throw new Error("Invalid staff object passed to generateToken");
}

  roleId: staff.roleId ? staff.roleId.toString() : null 
  return jwt.sign(
    {
      staffId: staff.staffId,
      email: staff.email,
      roleId: staff.roleId.toString()
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

module.exports = generateToken;


