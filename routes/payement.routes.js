import express from "express";
import {protect} from "../middleware/authMiddleware.js"
import {admin} from "../middleware/admin.js"
import {createOrder,verifyPayment} from "../controller/paymentController.js"

const router = express.Router();

router.route('/order',createOrder);
router.route('/verify',verifyPayment);
export default router;