import Cart from "../models/Cart.js";

// Add item to cart
export const addToCart = async (req, res, next) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body;

  try {
    let cart = await Cart.findOne({ user: userId });

    if (cart) {
      if (!cart.items) {
        cart.items = [];
      }

      // Check if product already exists in cart
      const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

      if (itemIndex > -1) {
        // Update quantity
        cart.items[itemIndex].quantity += quantity || 1;
      } else {
        // Add new product
        cart.items.push({ product: productId, quantity: quantity || 1 });
      }

      // const updatedCart = await cart.save();
      // res.json(updatedCart);
      await cart.save();
      const populatedCart = await Cart.findById(cart._id)
        .populate("items.product", "name price category image");
      res.json(populatedCart);
    } else {
      // Create new cart
      const newCart = await Cart.create({
        user: userId,
        items: [{ product: productId, quantity: quantity || 1 }]
      });
      // res.status(201).json(newCart);
      const populatedCart = await Cart.findById(newCart._id)
        .populate("items.product", "name price category image");
      res.status(201).json(populatedCart);

    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Get cart by user
export const getCartByUser = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product", "name price category image");

    if (cart) {
      res.json(cart);
    } else {
      res.status(404);
      throw new Error("Cart not found");
      // res.status(404).json({ message: "Cart not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Update item quantity
export const updateCartItem = async (req, res, next) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ user: userId });

    if (cart) {
      const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity = quantity;
        // await cart.save();
        // res.json(cart);
        await cart.save();
        const populatedCart = await Cart.findById(cart._id)
          .populate("items.product", "name price category image");
        res.json(populatedCart);
      } else {
        res.status(404);
        throw new Error("Product not found in cart");
        // res.status(404).json({ message: "Product not found in cart" });
      }
    } else {
      res.status(404);
      throw new Error("Cart not found");
      // res.status(404).json({ message: "Cart not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Remove item from cart
export const removeCartItem = async (req, res, next) => {
  const userId = req.user.id;
  const { productId } = req.body;

  try {
    const cart = await Cart.findOne({ user: userId });

    if (cart) {
      cart.items = cart.items.filter(item => item.product.toString() !== productId);
      // await cart.save();
      // res.json(cart);
      await cart.save();
      const populatedCart = await Cart.findById(cart._id)
        .populate("items.product", "name price category image");
      res.json(populatedCart);
    } else {
      res.status(404);
      throw new Error("Cart not found");
      // res.status(404).json({ message: "Cart not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Clear cart
export const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (cart) {
      cart.items = [];
      await cart.save();
      const populatedCart = await Cart.findById(cart._id)
        .populate("items.product", "name price category image");
      res.json(populatedCart);

      // res.json({ message: "Cart cleared" });
    } else {
      res.status(404);
      throw new Error("Cart not found");
      // res.status(404).json({ message: "Cart not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};