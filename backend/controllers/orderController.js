import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

// Create a new order
// export const createOrder = async (req, res, next) => {
//   const userId = req.user.id;
//   const { products, totalPrice } = req.body;

//   try {
//     const order = await Order.create({
//       user: userId,
//       products,
//       totalPrice,
//       status: "Pending"
//     });

//     res.status(201).json(order);
//   } catch (error) {
//     next(error);
//     // res.status(500).json({ message: error.message });
//   }
// };

export const createOrder = async (req, res, next) => {
  try {
    // const { userId } = req.body;
    const userId = req.user.id;

    // Get user's cart
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    // Calculate total price
    const totalPrice = cart.items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);

    // Create order
    const order = new Order({
      user: userId,
      // items: cart.products,
      products: cart.items.map(item => ({
        product: item.product._id,
        quantity: item.quantity
      })),
      totalPrice,
      status: "Pending"
    });

    await order.save();

    // Clear cart after placing order
    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (err) {
    // res.status(500).json({ error: err.message });
    next(err);
  }
};

// Get all orders (admin use)
export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .populate("products.product", "name price image category");

    res.json(orders);
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Get orders by user
export const getOrdersByUser = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("products.product", "name price image category");

    if (orders.length > 0) {
      res.json(orders);
    } else {
      res.status(404);
      throw new Error("No orders found for this user");
      // res.status(404).json({ message: "No orders found for this user" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Update order status
export const updateOrderStatus = async (req, res, next) => {
  const { status } = req.body;

  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      // Authorization check
      if (order.user.toString() !== req.user.id && !req.user.isAdmin) {
        res.status(403);
        throw new Error("Not authorized");
        // return res.status(403).json({ message: "Not authorized" });
      }

      order.status = status || order.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404);
      throw new Error("Order not found");
      // res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Delete order
export const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      // Authorization check
      if (order.user.toString() !== req.user.id && !req.user.isAdmin) {
        return res.status(403).json({ message: "Not authorized" });
      }

      await order.deleteOne();
      res.json({ message: "Order removed" });
    } else {
      res.status(404);
      throw new Error("Order not found");
      // res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    next(error);
    // res.status(500).json({ message: error.message });
  }
};

// Delete a single product from an order
export const deleteOrderProduct = async (req, res, next) => {
  try {
    const { orderId, productId } = req.params;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Authorization check (same style as deleteOrder)
    if (order.user.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Remove the product from the order
    order.products = order.products.filter(
      (item) => item.product.toString() !== productId
    );

    // Recalculate total price
    order.totalPrice = order.products.reduce((sum, item) => {
      const price = Number(item.product.price || 0);
      return sum + price * item.quantity;
    }, 0);

    await order.save();
    const updatedOrder = await Order.findById(orderId).populate("products.product");
    res.json({ message: "Product removed from order", order: updatedOrder });
  } catch (error) {
    next(error);
  }
};