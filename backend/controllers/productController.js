const Product = require("../models/ProductModel");

const getProductsController = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).send({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while fetching products",
    });
  }
};

const createProductController = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).send({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      error,
    });
  }
};

module.exports = {
  getProductsController,
  createProductController,
};