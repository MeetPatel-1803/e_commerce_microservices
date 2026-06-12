const { Router } = require('express');
const validate = require('../../middlewares/validate.middleware');
const productController = require('../../controllers/product.controller');
const {
  createProductSchema,
  updateProductSchema,
  reserveStockSchema,
} = require('../../validations/product.validation');
const authUser = require('../../middlewares/auth.middleware');
const userAccess = require('../../middlewares/userAccess.middleware');

const router = Router();

router.post(
  '/product',
  authUser,
  userAccess,
  validate(createProductSchema),
  productController.createProduct
);

router.get('/product', authUser, userAccess, productController.listProducts);

router.get(
  '/product/:id',
  authUser,
  userAccess,
  productController.getProductById
);

router.put(
  '/product/:id',
  authUser,
  userAccess,
  validate(updateProductSchema),
  productController.updateProduct
);

router.delete(
  '/product/:id',
  authUser,
  userAccess,
  productController.deleteProduct
);

router.post('/product/bulk', authUser, productController.getProductsByIds);

router.post(
  '/product/reserve-stock',
  authUser,
  validate(reserveStockSchema),
  productController.reserveStock
);

module.exports = router;
