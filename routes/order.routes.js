import express from "express";
import {protect} from "../middleware/authMiddleware.js"
import {admin} from "../middleware/admin.js"
import {createOrder,getOrders,myOrders ,updateOrderStatus,deleteOrder} from "../controller/orderController.js"

const router = express.Router();

router.route('/')
  .post(protect, createOrder)
  .get(protect, admin, getOrders);

  router.route('/myOrders').get(protect, myOrders);

router.route('/:id/status')
  .put(protect, admin, updateOrderStatus)
  .delete(protect, admin, deleteOrder);

export default router;