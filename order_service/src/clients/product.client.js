const axios = require('axios');
const ApiError = require('../utils/apiError');
const {
  PRODUCT_NOT_FOUND,
  INTERNAL_SERVER_ERROR,
} = require('../utils/messages');
const { RESPONSE_CODE } = require('../utils/constants');

const getProductById = async (productIds, token) => {
  try {
    const response = await axios.post(
      `${process.env.PRODUCT_SERVICE_URL}product/bulk`,
      { productIds },
      { headers: { Authorization: token } }
    );

    return response.data.data;
  } catch (error) {
    console.log('error', error);
    if (error.response?.data?.message) throw error.response.data;
    if (error.response?.status === RESPONSE_CODE.NOT_FOUND) {
      throw ApiError.notFound(PRODUCT_NOT_FOUND);
    }
    throw ApiError.internal(INTERNAL_SERVER_ERROR);
  }
};

const reserveStock = async (items, token) => {
  await axios.post(
    `${process.env.PRODUCT_SERVICE_URL}product/reserve-stock`,
    { items },
    {
      headers: {
        Authorization: token,
      },
    }
  );
};

module.exports = {
  getProductById,
  reserveStock,
};
