import express from "express";
import {protect} from "../middleware/authMiddleware.js"
import {admin} from "../middleware/admin.js"
import {getProducts, createProduct,getProductById,updateProduct,deleteProduct} from "../controller/productController.js"

import multer from "multer";
const upload = multer({ dest: 'uploads/' });


const productRouter = express.Router();
productRouter.route('/').get(getProducts).post(protect,admin,upload.single('image'),createProduct);

productRouter.route('/:id').get(getProductById).put(protect,admin,updateProduct).delete(protect,admin,deleteProduct);

export default productRouter;