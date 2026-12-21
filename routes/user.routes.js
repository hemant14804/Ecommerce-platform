import express from "express";
import {registerUser, loginUser, getUser } from "../controller/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/admin.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/user",protect,admin,getUser);

export default router;