const express = require("express");

const {
  getProductsController,
  createProductController,
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/get-products", authMiddleware, getProductsController);

router.post("/create-product", authMiddleware, createProductController);

module.exports = router;