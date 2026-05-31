const express = require('express');
const router = express.Router();

const controller = require('../controllers/product.controller');

const validate = require('../middlewares/validate.middleware');
const uploadImage = require('../middlewares/upload.middleware');

const productSchema = require('../validations/product.validation');

const authMiddleware = require('../middlewares/auth.middleware');

// Protect all product routes with auth middleware
router.use(authMiddleware);

router.post(
    '/',
    uploadImage,
    validate(productSchema),
    controller.create
);

router.get('/', controller.getAll);

router.get('/:id', controller.getOne);

router.put(
    '/:id',
    uploadImage,
    validate(productSchema),
    controller.update
);

router.delete('/:id', controller.remove);

module.exports = router;