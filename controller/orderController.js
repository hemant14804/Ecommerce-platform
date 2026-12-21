import Order from "../model/order.js";

const createOrder = async (req, res) => {
  try {
    const { userId, products, totalAmount, status,paymentId, address } = req.body;
   const order = await Order.create({
      user: req.user._id,
      products, 
      totalAmount,
      status,
      paymentId,
      address
    });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate("user", "name email").populate("products.product", "name price");
    res.json(orders);
  }
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate("user", "name email").populate("products.product", "name price");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = status;    
      await order.save();
      res.json(order);
    } else {
      res.status(404).json({ message: "Order not found" });
    }     
  } catch (error) {
    res.status(500).json({ message: error.message });
  } 
};

const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);    
    if (order) {
      await order.remove();
      res.json({ message: "Order removed" });
    } else {
      res.status(404).json({ message: "Order not found" });
    }         

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createOrder, getOrders, myOrders, updateOrderStatus, deleteOrder };

