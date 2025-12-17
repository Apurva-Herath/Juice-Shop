const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { productValidationRules } = require("../validators/productValidator");
const { validate } = require("../validators/validate");

const authMiddleware = require("../middleware/authMiddleware");

// CREATE product (admin only)
router.post(
  "/",
  authMiddleware,
  authMiddleware.isAdmin,
  productValidationRules,
  validate,
  createProduct
);

// UPDATE product (admin only)
router.put(
  "/:id",
  authMiddleware,
  authMiddleware.isAdmin,
  productValidationRules,
  validate,
  updateProduct
);

// DELETE product (admin only)
router.delete(
  "/:id",
  authMiddleware,
  authMiddleware.isAdmin,
  deleteProduct
);

// GET all products (no auth required)
router.get("/", getProducts);

// GET product by ID (no auth required)
router.get("/:id", getProductById);

module.exports = router;
