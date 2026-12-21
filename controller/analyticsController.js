import Order from "../model/order.js";
import Product from "../model/product.js";
import User from "../model/User.js";

const getAdminStats = async (req, res) => {

  try {
    const orders = await Order.find({});
    const totalOrders = await Order.countDocuments({});
    const totalIncome = await Order.reduce((acc, order) => acc + order.totalAmount, 0);

    const totalProducts = await Product.countDocuments({});
    const totalUsers = await User.countDocuments({role: "user"});

    res.status(200).json({
      totalOrders,
      totalIncome: totalIncome[0]?.total || 0,
      totalProducts,
      totalUsers
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getAdminStats };