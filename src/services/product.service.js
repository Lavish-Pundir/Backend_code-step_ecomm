import productRepository from "../repository/product.repository.js";

const addProductService = async (data) => {
    try {
        const productRepo = await productRepository.createProduct(data);
        return productRepo;
    } catch (err) {
        throw new Error(`Error in addProductService: ${err.message}`);
    }
};

const getAllProducts = async () => {
    try {
        const products = await productRepository.getProducts();
        return products;
    } catch (err) {
        throw new Error(`Error in getAllProducts: ${err.message}`);
    }
};

const deleteProduct = async (productId, userId) => {
    try {
        const result = await productRepository.deleteProduct(productId, userId);
        return result;
    } catch (err) {
        throw new Error(`Error in deleteProduct: ${err.message}`);
    }
}

export default {
    addProductService,
    getAllProducts,
    deleteProduct
}
