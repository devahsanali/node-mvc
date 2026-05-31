const Joi = require('joi');

const productSchema = Joi.object({
    name: Joi.string().min(3).max(255).required(),
    description: Joi.string().allow('', null),
    price: Joi.number().positive().required(),
    image: Joi.string().allow('', null)
});

module.exports = productSchema;