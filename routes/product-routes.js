const express = require("express");
const {
  getAllProducts,
  createProduct,
  getProductById,
  updateProductById,
  deleteProductById,
} = require("../controllers/product-controller");

const router = express.Router();

// Get all products
router.get("/get", getAllProducts);

// Get a product by ID
router.get("/get/:id", getProductById);

// Create a new product
router.post("/add", createProduct);

// Update a product by ID
router.put("/update/:id", updateProductById);

// Delete a product by ID
router.delete("/delete/:id", deleteProductById);

module.exports = router;
