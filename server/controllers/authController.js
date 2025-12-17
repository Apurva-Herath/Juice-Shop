const Admin = require("../models/AdminModel"); //We need this model to create and find admin users.
const bcrypt = require("bcryptjs"); //Used to hash passwords and compare hashed passwords.
const jwt = require("jsonwebtoken"); //Used to create login tokens.

// REGISTER ADMIN
exports.registerAdmin = async (req, res) => { //exports.registerAdmin → Makes the function available outside this file.
//async → Because we will use await for database operations.
  try {
    const { name, email, password } = req.body;

    // Check if email already exists
    const existingAdmin = await Admin.findOne({ email }); //Look for an existing admin with the same email.To prevent duplicate accounts.
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }
// Hash password
    const hashedPassword = await bcrypt.hash(password, 10); //Hash the password before saving it. *Plain-text passwords are never saved to the database. The 10 is the salt rounds, a measure of hashing complexity.

    // Create admin
    const admin = await Admin.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: admin,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// LOGIN ADMIN
exports.loginAdmin = async (req, res) => { //Another exported async function for login.
  try {
    const { email, password } = req.body; //Get user email & password from request.

    // Check email
    const admin = await Admin.findOne({ email }); //Look up the admin with the entered email.
    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, admin.password);//Compare the entered password with the hashed password stored in the database.
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

     // INCLUDE ROLE IN TOKEN
    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role, // 🔥 IMPORTANT!
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};