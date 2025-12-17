const express = require("express");
const router = express.Router();
const { registerAdmin, loginAdmin } = require("../controllers/authController");

// Register admin
router.post("/register", registerAdmin); //When someone calls POST → /api/auth/register → run the registerAdmin function.

// Login admin
router.post("/login", loginAdmin); //When someone calls POST → /api/auth/login → run the loginAdmin function.

module.exports = router; //Makes the routes available for index.js.
