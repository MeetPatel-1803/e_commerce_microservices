const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().trim().max(255).required(),
  description: Joi.string().trim().allow('').optional(),
  price: Joi.number().positive().required(),
  stock: Joi.number().integer().min(0).required(),
});

const updateProductSchema = Joi.object({
  name: Joi.string().trim().max(255),

  description: Joi.string().trim().allow(''),

  price: Joi.number().positive(),

  stock: Joi.number().integer().min(0),

  isActive: Joi.boolean(),
}).min(1);

const getBulkProductsSchema = Joi.object({
  productIds: Joi.array().items(Joi.string().uuid()).min(1).required(),
});

const reserveStockSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string().uuid().required(),

        quantity: Joi.number().integer().min(1).required(),
      })
    )
    .required(),
});

module.exports = {
  createProductSchema,
  updateProductSchema,
  getBulkProductsSchema,
  reserveStockSchema,
};
