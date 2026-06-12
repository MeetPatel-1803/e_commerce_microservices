const productClient = require('../clients/product.client');
const sequelize = require('../config/database');
const { Order, OrderItem } = require('../models/index');
const ApiError = require('../utils/apiError');
const { ORDER_STATUS } = require('../utils/constants');
const { OUT_OF_STOCK, ORDER_NOT_FOUND } = require('../utils/messages');

const createOrder = async (payload, userId, token) => {
  let totalAmount = 0;
  const orderItems = [];

  const productIds = payload.items.map((item) => item.productId);

  const products = await productClient.getProductById(productIds, token);

  const productMap = new Map();

  products.forEach((product) => {
    productMap.set(product.id, product);
  });

  // validate stock
  for (const item of payload.items) {
    const product = productMap.get(item.productId);

    if (!product) {
      throw ApiError.notFound(`Product ${item.productId} not found`);
    }

    if (product.stock < item.quantity) {
      throw ApiError.badRequest(
        `Insufficient stock for product: ${product.name}`
      );
    }

    const totalPrice = Number(product.price) * item.quantity;

    totalAmount += totalPrice;

    orderItems.push({
      product_id: product.id,
      product_name: product.name,
      quantity: item.quantity,
      unit_price: product.price,
      total_price: totalPrice,
    });
  }

  // update stock
  await productClient.reserveStock(payload.items, token);

  // create order
  const transaction = await sequelize.transaction();

  try {
    const order = await Order.create(
      {
        user_id: userId,
        total_amount: totalAmount,
        status: ORDER_STATUS.COMPLETED,
      },
      { transaction }
    );

    await OrderItem.bulkCreate(
      orderItems.map((item) => ({
        ...item,
        order_id: order.id,
      })),
      { transaction }
    );

    await transaction.commit();

    return {
      orderId: order.id,
      totalAmount,
      items: orderItems,
    };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const getOrders = async (userId, page = 1, limit = 10) => {
  const offset = (page - 1) * limit;

  const { rows, count } = await Order.findAndCountAll({
    where: {
      user_id: userId,
    },

    include: [
      {
        model: OrderItem,
        as: 'items',
      },
    ],

    offset,
    limit,

    order: [['created_at', 'DESC']],
  });

  return {
    orders: rows,
    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    },
  };
};

const getOrderById = async (orderId, userId) => {
  const order = await Order.findOne({
    where: {
      id: orderId,
      user_id: userId,
    },

    include: [
      {
        model: OrderItem,
        as: 'items',
      },
    ],
  });

  if (!order) {
    throw ApiError.notFound(ORDER_NOT_FOUND);
  }

  return order;
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
};
