const Staff=require("../models/Staff");
const generateStaffId=require("../utils/generateStaffId");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const generateToken=require("../utils/generateToken");


// To add new staff
exports.addStaff = async (req, res) => {
  try {
    const {
      roleId,
      age,
      specializationId,
      consultationFee,
      workingDays,
      name,
      password,
      email,
      address,
      contactNo,
    } = req.body;

    if (roleId == 2 && age < 25) {
      return res.status(400).json({ message: "Doctor must be at least 25 years of age." });
    } else if (roleId != 2 && age < 18) {
      return res.status(400).json({ message: "Age must be greater than 18." });
    }

    const exist = await Staff.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Staff already exists with this email." });
    }

    if (roleId == 2 && (!specializationId || !consultationFee || !workingDays)) {
      return res.status(400).json({
        message: "Doctor must have specializationId, consultationFee, and workingDays.",
      });
    }

    const plainPassword = password || 'default123';
    console.log("Password to hash:", plainPassword);
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const staffId = await generateStaffId(roleId);

    const newStaff = new Staff({
      staffId,
      name,
      email,
      address,
      contactNo,
      age,
      roleId,
      specializationId: roleId == 2 ? specializationId : undefined,
      consultationFee: roleId == 2 ? consultationFee : undefined,
      workingDays: roleId == 2 ? workingDays : undefined,
      password: hashedPassword,
      isActive: true,
    });

    await newStaff.save();

    const cleaned = {
      staffId,
      name,
      email,
      roleId,
      age,
      contactNo,
      isActive: true,
      ...(roleId == 2 && {
        specializationId,
        consultationFee,
        workingDays,
      }),
    };

    res.status(201).json({
      message: "Staff created successfully",
      staff: cleaned,
      temporaryPassword: plainPassword, // shows the plain password only once
    });
  } catch (err) {
    console.error("Error adding staff:", err);
    if (err.code === 11000 && err.keyPattern?.staffId) {
      return res.status(409).json({ message: "Duplicate staffId detected. Please try again." });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// Staff/admin login
exports.login = async (req, res) => {
  const { email, password, roleId } = req.body;

  if (!email || !password || !roleId) {
    return res.status(400).json({ message: "Email, password, and roleId are required" });
  }

  try {
    // 1. Admin hardcoded login (optional)
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD &&
      parseInt(roleId) === parseInt(process.env.ADMIN_ROLE_ID)
    ) {
      const token = jwt.sign(
        {
          email: process.env.ADMIN_EMAIL,
          roleId: process.env.ADMIN_ROLE_ID,
          isAdmin: true,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.status(200).json({
        message: "Admin login successful",
        token,
        role: "admin",
      });
    }

    // 2. Staff login
    const staff = await Staff.findOne({ email }).select('staffId email password roleId').lean();
    if (!staff) {
      return res.status(401).json({ message: "Staff not found or inactive" });
    }

    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    if (!staff._id) {
      return res.status(500).json({ message: "Staff record missing ID" });
    }
    console.log("Logging in staff:", staff);
    console.log("staff.roleId:", staff.roleId); // NEW
    console.log("typeof staff.roleId:", typeof staff.roleId); // NEW
    console.log("Staff before token:", staff);
    console.log("Staff before token:", {
      staffId: staff.staffId,
      email: staff.email,
      roleId: staff.roleId,
      typeofRoleId: typeof staff.roleId
    });

const token = generateToken({
  staffId: staff.staffId,
  email: staff.email,
  roleId: staff.roleId,
});



    res.status(200).json({
      message: "Login successful",
      token,
      staff: {
        name: staff.name,
        email: staff.email,
        roleId: staff.roleId,
        staffId: staff.staffId,
      },
    });
  } catch (err) {
    console.error("Login error:", err.message, err.stack); // 
    res.status(500).json({ message: "Server Error", error: err.message });
}
;
  };


//Reset password
exports.resetPassword = async (req, res) => {
  try {
    const { staffId } = req.params;

    const staff = await Staff.findOne({ staffId });
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    const defaultPassword = "1234";
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    staff.password = defaultPassword;
    await staff.save();

    res.status(200).json({
      success: true,
      message: `Password reset to default for ${staff.name}`,
      staffId: staff.staffId
    });
  } catch (err) {
    console.error("Error in resetPassword:", err);
    res.status(500).json({ message: "Server error" });
  }
};

//get all staff
exports.getAllStaff=async(req,res)=>{
    try{
        const {roleId,status}=req.query;
        const filter={}
        if (roleId) filter.roleId=parseInt(roleId);
        if (status) filter.isActive=status==="true";
        const staffList=await Staff.find(filter)
        .select("-password");
        res.status(200).json({
            success:true,
            count:staffList.length,
            data:staffList
        });
    }catch(err){
        res.status(500).json({message:"Error fetching staff list",error:err.message});
    }
};
//update staff
exports.updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      email,
      address,
      contactNo,
      age,
      roleId,
      specializationId,
      consultationFee,
      workingDays,
      isActive
    } = req.body;
    const staff = await Staff.findById(id);
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    // Check if roleId is valid (1-5 are valid role IDs)
    if (roleId && (roleId < 1 || roleId > 5)) {
      return res.status(400).json({ message: "Invalid roleId" });
    }
    if ((roleId === 2 && age < 25) || (roleId !== 2 && age < 18)) {
      return res.status(400).json({ message: "Age does not meet role requirements" });
    }
    const existing = await Staff.findOne({ email, roleId, _id: { $ne: id } });
    if (existing) {
      return res.status(409).json({ message: "Another staff with this email and role exists" });
    }
    staff.name = name || staff.name;
    staff.email = email || staff.email;
    staff.address = address || staff.address;
    staff.contactNo = contactNo || staff.contactNo;
    staff.age = age || staff.age;
    staff.roleId = roleId || staff.roleId;
    staff.isActive= isActive || staff.isActive;
    // Doctor-specific fields
    if (roleId === 2) {
      if (!specializationId || !consultationFee || !workingDays) {
        return res.status(400).json({
          message: "Specialization, consultation fee, and working days are required for doctors",
        });
      }
      staff.specializationId = specializationId;
      staff.consultationFee = consultationFee;
      staff.workingDays = workingDays;
    } else if (roleId) {
      // Clear doctor-only fields if not a doctor
      staff.specializationId = undefined;
      staff.consultationFee = undefined;
      staff.workingDays = undefined;
    }
    await staff.save();

    res.status(200).json({
      success: true,
      message: "Staff updated successfully",
      data: staff,
    });
    } catch (error) {
    console.error("Error updating staff:", error);
    res.status(500).json({ message: "Internal server error", error });
}
};

// Get staff by ID
exports.getStaffById = async (req, res) => {
  try {
    const { id } = req.params;

    const staff = await Staff.findById(id);

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    res.status(200).json({ success: true, staff });
  } catch (error) {
    console.error("Error fetching staff by ID:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

//deactivate staff
exports.deactivateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const staff = await Staff.findById(id);
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    if (!staff.isActive) {
      return res.status(400).json({ message: "Staff is already deactivated" });
    }
    staff.isActive = false;
    await staff.save();
    res.status(200).json({
      success: true,
      message: "Staff deactivated successfully",
      data: staff,
    });
  } catch (error) {
    console.error("Error deactivating staff:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};
