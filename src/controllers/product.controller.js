import productService from "../services/product.service.js";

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

const getAllProducts =async (req, res) => {
    try {
        const products = await productService.getAllProducts();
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

export default {
    addProduct,
    getAllProducts,
    deleteProduct
}