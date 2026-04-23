import express from 'express';
import productController from '../controllers/product.controller.js';
import upload from '../middleware/upload.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.post(
    "/add",
    authMiddleware,
    upload.single("file"),
    productController.addProduct
);

router.get(
    "/",
    productController.getAllProducts
);

router.delete(
    "/delete/:id",
    authMiddleware,
    productController.deleteProduct
);

export default router;
