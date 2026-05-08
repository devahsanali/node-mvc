const productModel = require('../models/product.model');

const createProduct = async (data) => {
    const result = await productModel.insert(data);

    return {
        id: result.insertId,
        ...data
    };
};

const getAllProducts = async () => {
    return productModel.findAll();
};

const getProductById = async (id) => {
    return productModel.findById(id);
};

const updateProduct = async (id, data) => {
    return productModel.updateById(id, data);
};

const deleteProduct = async (id) => {
    return productModel.deleteById(id);
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};