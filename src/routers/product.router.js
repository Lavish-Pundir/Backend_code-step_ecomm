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
    authMiddleware,
    productController.getAllProducts
);

router.get(
    "/search",
    // authMiddleware,
    productController.searchProducts
);

router.get(
    "/:id",
    authMiddleware,
    productController.getProductById
);

router.put(
    "/update/:id",
    authMiddleware,
    upload.array('file'),
    // upload.single("file"),     // If you want to allow updating the product image as well
    productController.updateProduct
);

router.delete(
    "/delete/:id",
    authMiddleware,
    productController.deleteProduct
);

export default router;
