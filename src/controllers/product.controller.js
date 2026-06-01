import productService from "../services/product.service.js";
import { decodeToken } from "../utils/token.utils.js";

const addProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;

        const productData = {
            name,
            price,
            description,
            image: req.file.filename,
            userId: req.user.id   // auth middleware se aayega
        };

        const result = await productService.addProductService(productData);
        return res.status(201).json({
            success: true,
            message: "Product added successfully",
            data: result
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

const getAllProducts = async (req, res) => {
    const currentUserId = req.user.id;
    // console.log("Current User ID in getAllProducts:", currentUserId);
    try {
        const products = await productService.getAllProducts({ id: currentUserId });
        return res.status(200).json({
            success: true,
            data: products,
            message: "products fetched successfully"
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await productService.getProductById(productId);
        if (product) {
            return res.status(200).json({
                success: true,
                data: product,
                message: "Product fetched successfully"
            });
        } else {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const updateProduct = async (req, res) => {
    try {

        const productId = req.params.id;
        const { name, price, description } = req.body || {};
        const updateData = { name, price, description };

        const updatedProduct = await productService.updateProduct(productId, req.user.id, updateData);
        return res.status(200).json({
            success: true,
            data: updatedProduct,
            message: "Product updated successfully"
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const result = await productService.deleteProduct(productId, req.user.id);
        if (result) {
            return res.status(200).json({
                success: true,
                message: "Product deleted successfully"
            });
        } else {
            return res.status(404).json({
                success: false,
                message: "Product not found or you are not authorized to delete this product"
            })
        }
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
};

const searchProducts = async (req, res) => {
    try {
        const query = req.query.q;

         if (!query) {
            return res.status(400).json({
                success: false,
                message: "Search query is required"
            });
        }
        
        const searchResults = await productService.searchProducts(query);
        return res.status(200).json({
            success: true,
            data: searchResults,
            message: "Search completed successfully"
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

export default {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts,
}