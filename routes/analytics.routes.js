import express from 'express';
import {protect} from '../middleware/auth.middleware.js';
import { admin } from '../middleware/admin.middleware.js';
import { getAdminStats } from '../controller/analyticsController.js';

const router = express.Router();

router.get("/", protect, admin,getAdminStats);

export default router;