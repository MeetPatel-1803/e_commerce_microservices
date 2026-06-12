const {
  successResponseData,
  successResponseWithoutData,
} = require('../utils/response');
const productService = require('../services/product.service');
const asyncHandler = require('../utils/asyncHandler');
const { META_CODE, PAGE, LIMIT } = require('../utils/constants');
const {
  PRODUCT_CREATED_SUCCESSFULLY,
  PRODUCTS_FETCHED_SUCCESSFULLY,
  PRODUCT_UPDATED_SUCCESSFULLY,
  PRODUCT_DELETED_SUCCESSFULLY,
  STOCK_RESERVED_SUCCESSFULLY,
} = require('../utils/messages');

const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct({
    ...req.body,
    userId: req.user.userId,
  });

  return successResponseData(
    res,
    product,
    META_CODE.SUCCESS,
    PRODUCT_CREATED_SUCCESSFULLY
  );
});

const listProducts = asyncHandler(async (req, res) => {
  const result = await productService.listProducts({
    page: Number(req.query.page) || PAGE,
    limit: Number(req.query.limit) || LIMIT,
    search: req.query.search || '',
  });

  return successResponseData(
    res,
    result,
    META_CODE.SUCCESS,
    PRODUCTS_FETCHED_SUCCESSFULLY
  );
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);

  return successResponseData(
    res,
    product,
    META_CODE.SUCCESS,
    PRODUCTS_FETCHED_SUCCESSFULLY
  );
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);

  return successResponseData(
    res,
    product,
    META_CODE.SUCCESS,
    PRODUCT_UPDATED_SUCCESSFULLY
  );
});

const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);

  return successResponseWithoutData(
    res,
    META_CODE.SUCCESS,
    PRODUCT_DELETED_SUCCESSFULLY
  );
});

const getProductsByIds = asyncHandler(async (req, res) => {
  const products = await productService.getProductsByIds(req.body.productIds);
  return successResponseData(
    res,
    products,
    META_CODE.SUCCESS,
    PRODUCTS_FETCHED_SUCCESSFULLY
  );
});

const reserveStock = asyncHandler(async (req, res) => {
  const result = await productService.reserveStock(req.body.items);
  return successResponseData(
    res,
    result,
    META_CODE.SUCCESS,
    STOCK_RESERVED_SUCCESSFULLY
  );
});

module.exports = {
  createProduct,
  listProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByIds,
  reserveStock,
};
