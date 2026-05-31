const productService = require('../services/product.service');

const create = async (req, res, next) => {
    try {
        const payload = {
            ...req.body,
            image: req.file ? `/uploads/products/${req.file.filename}` : undefined
        };

        const product = await productService.createProduct(payload);

        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
};

const getAll = async (req, res, next) => {
    try {
        const products = await productService.getAllProducts();

        res.json(products);
    } catch (error) {
        next(error);
    }
};

const getOne = async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const payload = {
            ...req.body,
            image: req.file ? `/uploads/products/${req.file.filename}` : undefined
        };

        const result = await productService.updateProduct(
            req.params.id,
            payload
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json({
            message: 'Product updated successfully'
        });

    } catch (error) {
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        const result = await productService.deleteProduct(
            req.params.id
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json({
            message: 'Product deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    create,
    getAll,
    getOne,
    update,
    remove
};