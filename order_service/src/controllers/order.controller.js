const { successResponseData } = require('../utils/response');
const orderService = require('../services/order.service');
const asyncHandler = require('../utils/asyncHandler');
const { META_CODE } = require('../utils/constants');
const {
  ORDER_CREATED_SUCCESSFULLY,
  ORDER_FETCHED_SUCCESSFULLY,
} = require('../utils/messages');

const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(
    req.body,
    req.user.userId,
    req.headers.authorization
  );

  return successResponseData(
    res,
    order,
    META_CODE.SUCCESS,
    ORDER_CREATED_SUCCESSFULLY
  );
});

const getOrders = asyncHandler(async (req, res) => {
  const result = await orderService.getOrders(
    req.user.userId,
    Number(req.query.page) || 1,
    Number(req.query.limit) || 10
  );

  return successResponseData(
    res,
    result,
    META_CODE.SUCCESS,
    ORDER_FETCHED_SUCCESSFULLY
  );
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id, req.user.userId);

  return successResponseData(
    res,
    order,
    META_CODE.SUCCESS,
    ORDER_FETCHED_SUCCESSFULLY
  );
});

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
};
