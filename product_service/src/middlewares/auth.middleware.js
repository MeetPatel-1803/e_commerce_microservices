const { verifyToken } = require('../utils/jwt');
const { Unauthorized } = require('../utils/messages');
const ApiError = require('../utils/apiError');
const { RESPONSE_CODE } = require('../utils/constants');

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw ApiError.unauthorized(Unauthorized);
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    throw ApiError.unauthorized(Unauthorized);
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    throw ApiError.unauthorized(Unauthorized);
  }
};

module.exports = auth;
