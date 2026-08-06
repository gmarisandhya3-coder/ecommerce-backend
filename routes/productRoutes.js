const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProduct
} = require("../controller/productController");

// Add Product
router.post(
    "/add-product",
    upload.single("image"),
    addProduct
);

// Get All Products
router.get("/", getProducts);

// Search Products
router.get("/search", searchProduct);

// Get Single Product
router.get("/:id", getProductById);

// Update Product
router.put("/:id", updateProduct);

// Delete Product
router.delete("/:id", deleteProduct);

module.exports = router;