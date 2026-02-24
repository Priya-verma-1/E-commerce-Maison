import Product from "../models/Product.js";
import uploadToCloudinary from '../utils/cloudinaryUpload.js';

// Create a new product
export const createProduct = async (req, res, next) => {
  const { name, category, price, description, image } = req.body;
  try {
    // const imageUrl = await uploadToCloudinary(req.file.path);
    let imageUrl;

    if (req.file) {
      // File upload case
      imageUrl = await uploadToCloudinary(req.file.path);
    } else if (image) {
      // Direct URL or local path case
      imageUrl = image;
    }

    const product = await Product.create({ name, category, price, description, image: imageUrl });
    res.status(201).json(product);
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Get all products
export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Get single product by ID
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404);
      throw new Error("Product not found");
      // res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Update product
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      product.name = req.body.name || product.name;
      product.category = req.body.category || product.category;
      product.price = req.body.price || product.price;
      product.description = req.body.description || product.description;
      product.image = req.body.image || product.image;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404);
      throw new Error("Product not found");
      // res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Delete product
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.deleteOne();
      res.json({ message: "Product removed" });
    } else {
      res.status(404);
      throw new Error("Product not found");
      // res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};