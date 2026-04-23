import ProductModel from "../models/product.model.js";

 const createProduct = async (data) => {
    try {
        const newProduct = await ProductModel.create(data); 
        return newProduct;
    } catch (err) {
        throw new Error(`Error in createProduct: ${err.message}`);
    }
};

const getProducts = async () => {
    try {
        const products = await ProductModel.find().populate("userId", "name email");
        return products;
    } catch (err) {
        throw new Error(`Error in getProducts: ${err.message}`);
    }
};

const deleteProduct = async (productId, userId ) => {
    try {
        const product = await ProductModel.findOne({_id: productId, userId: userId});
        if (!product) {
            return false;  // product not found or user not authorized
        } else {
            await ProductModel.deleteOne({_id: productId});
            return true;  // product deleted successfully
        }
    } catch (err) {
        throw new Error(`Error in deleteProduct: ${err.message}`);
    }
}

export default {
    createProduct,
    getProducts,
    deleteProduct
}