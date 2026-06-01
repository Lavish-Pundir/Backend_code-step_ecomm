import productRepository from "../repository/product.repository.js";


const addProductService = async (data) => {
    try {
        const productRepo = await productRepository.createProduct(data);
        return productRepo;
    } catch (err) {
        throw new Error(`Error in addProductService: ${err.message}`);
    }
};

const getAllProducts = async ({id}) => {
    // console.log("User ID in getAllProducts service:", id);
    try {
        const products = await productRepository.getProducts(id);
        return products;
    } catch (err) {
        throw new Error(`Error in getAllProducts: ${err.message}`);
    }
};

const getProductById = async (productId) => {
    try {
        const product = await productRepository.getProductById(productId);
        return product;
    } catch (err) {
        throw new Error(`Error in getProductById: ${err.message}`);
    }
};

const updateProduct = async (productId, userId, updateData) => {
    try {
        const product = await productRepository.getProductById(productId);
        if (!product) {
            throw new Error("Product not found");
        }
        // Check if the user id then matches the product owner id

        if (product.userId._id.toString() !== userId) {
            throw new Error("Unauthorized: You can only update your own products");
        }
        // If authorized, proceed with the update
        const updatedProduct = await productRepository.updateProduct(productId, updateData);
        return updatedProduct;
    } catch (err) {
        throw new Error(`Error in updateProduct: ${err.message}`);
    }
};

const deleteProduct = async (productId, userId) => {
    try {
        const result = await productRepository.deleteProduct(productId, userId);
        return result;
    } catch (err) {
        throw new Error(`Error in deleteProduct: ${err.message}`);
    }
};

const searchProducts = async (query) => {
    try {
        const searchResults = await productRepository.searchProducts(query);
        return searchResults;
    } catch (err) { 
        throw new Error(`Error in searchProducts: ${err.message}`);
    }
};

export default {
    addProductService,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts,
}
