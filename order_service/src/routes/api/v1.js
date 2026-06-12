const { Router } = require('express');
const validate = require('../../middlewares/validate.middleware');
const { createOrderSchema } = require('../../validations/order.validation');
const authUser = require('../../middlewares/auth.middleware');
const orderController = require('../../controllers/order.controller');

const router = Router();

router.post(
  '/order',
  authUser,
  validate(createOrderSchema),
  orderController.createOrder
);

router.get('/order', authUser, orderController.getOrders);

router.get('/order/:id', authUser, orderController.getOrderById);

module.exports = router;
