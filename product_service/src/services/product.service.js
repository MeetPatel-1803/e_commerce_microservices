const { Product } = require('../models/index');
const { Op } = require('sequelize');
const ApiError = require('../utils/apiError');
const { RESPONSE_CODE } = require('../utils/constants');
const {
  PRODUCT_ALREADY_EXISTS,
  PRODUCT_NOT_FOUND,
} = require('../utils/messages');
const sequelize = require('../config/database');

const createProduct = async (payload) => {
  const existingProduct = await Product.findOne({
    where: {
      name: payload.name,
    },
  });

  if (existingProduct) {
    throw ApiError(RESPONSE_CODE.CONFLICT, PRODUCT_ALREADY_EXISTS);
  }

  const product = await Product.create({
    name: payload.name,
    description: payload.description,
    price: payload.price,
    stock: payload.stock,
    userId: payload.userId,
  });

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    userId: product.userId,
  };
};

const listProducts = async ({ page = 1, limit = 10, search = '' }) => {
  const offset = (page - 1) * limit;

  const where = {
    isActive: true,
  };

  if (search) {
    where.name = {
      [Op.iLike]: `%${search}%`,
    };
  }

  const { rows, count } = await Product.findAndCountAll({
    where,
    offset,
    limit,
    order: [['created_at', 'DESC']],
  });

  return {
    products: rows.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      userId: product.userId,
    })),

    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    },
  };
};

const getProductById = async (id) => {
  const product = await Product.findOne({
    where: {
      id,
      isActive: true,
    },
  });

  if (!product) {
    throw ApiError.notFound(PRODUCT_NOT_FOUND);
  }

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    userId: product.userId,
  };
};

const updateProduct = async (productId, payload) => {
  const product = await Product.findByPk(productId);

  if (!product) {
    throw ApiError.notFound(PRODUCT_NOT_FOUND);
  }

  await product.update({
    ...(payload.name && {
      name: payload.name,
    }),

    ...(payload.description !== undefined && {
      description: payload.description,
    }),

    ...(payload.price && {
      price: payload.price,
    }),

    ...(payload.stock !== undefined && {
      stock: payload.stock,
    }),

    ...(payload.isActive !== undefined && {
      isActive: payload.isActive,
    }),
  });

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    isActive: product.isActive,
  };
};

const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);

  if (!product) {
    throw ApiError.notFound(PRODUCT_NOT_FOUND);
  }

  product.set({
    isActive: false,
  });

  await product.save();
};

const getProductsByIds = async (productIds) => {
  const products = await Product.findAll({
    where: {
      id: {
        [Op.in]: productIds,
      },
      isActive: true,
    },
  });

  return products.map((product) => ({
    id: product.id,
    name: product.name,
    price: Number(product.price),
    stock: product.stock,
    isActive: product.isActive,
  }));
};

const reserveStock = async (items) => {
  const transaction = await sequelize.transaction();
  try {
    const productIds = items.map((item) => item.productId);
    const products = await Product.findAll({
      where: {
        id: {
          [Op.in]: productIds,
        },
      },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    const productMap = new Map(
      products.map((product) => [product.id, product])
    );
    for (const item of items) {
      const product = productMap.get(item.productId);

      if (!product) {
        throw ApiError.notFound(PRODUCT_NOT_FOUND);
      }

      if (product.stock < item.quantity) {
        throw ApiError(
          RESPONSE_CODE.BAD_REQUEST,
          `${product.name} Out of Stock!`
        );
      }

      await product.update(
        {
          stock: product.stock - item.quantity,
        },
        { transaction }
      );
    }

    await transaction.commit();

    return true;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = {
  createProduct,
  listProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByIds,
  reserveStock,
};
