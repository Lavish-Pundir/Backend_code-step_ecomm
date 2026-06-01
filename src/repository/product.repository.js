import ProductModel from "../models/product.model.js";

const createProduct = async (data) => {
    try {
        const newProduct = await ProductModel.create(data);
        return newProduct;
    } catch (err) {
        throw new Error(`Error in createProduct: ${err.message}`);
    }
};

const getProducts = async (id) => {
    // console.log("User ID in getProducts:", id);
    try {
        const products = await ProductModel.find({ userId: id }).populate("userId", "name email");
        return products;
    } catch (err) {
        throw new Error(`Error in getProducts: ${err.message}`);
    }
};

const getProductById = async (productId) => {
    try {
        const product = await ProductModel.findById(productId).populate("userId", "name email");
        return product;
    } catch (err) {
        throw new Error(`Error in getProductById: ${err.message}`);
    }
};

const updateProduct = async (productId, updateData) => {
    try {
        const updatedProduct = await ProductModel.findByIdAndUpdate(
            productId,
            updateData,
            { new: true }
        );
        if (!updatedProduct) {
            throw new Error("Product not found or Unauthorized");
        }
        return updatedProduct;

    } catch (err) {
        throw new Error(`Error in updateddProduct: ${err.message}`);
    }
};

const deleteProduct = async (productId, userId) => {
    try {
        const product = await ProductModel.findOne({ _id: productId, userId: userId });
        if (!product) {
            return false;  // product not found or user not authorized
        } else {
            await ProductModel.deleteOne({ _id: productId });
            return true;  // product deleted successfully
        }
    } catch (err) {
        throw new Error(`Error in deleteProduct: ${err.message}`);
    }
}

const searchProducts = async (query) => {
    try {
        const searchResults = await ProductModel.find({
            $or: [
                { name: { $regex: query, $options: "i" } },
                { category: { $regex: query, $options: "i" } },
                { description: { $regex: query, $options: "i" } }
            ]
        }).populate("userId", "name email");

        return searchResults;
    } catch (err) {
        throw new Error(`Error in searchProducts: ${err.message}`);
    }
};

export default {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts,
}