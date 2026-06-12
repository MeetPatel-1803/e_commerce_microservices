const ApiError = require('../utils/apiError.js');
const { RESPONSE_CODE } = require('../utils/constants.js');
const { verifyToken } = require('../utils/jwt.js');
const {
  ACCESS_TOKEN_REQUIRED,
  INVALID_TOKEN_FORMAT,
  INVALID_OR_EXPIRED_TOKEN,
} = require('../utils/messages.js');

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(
      new ApiError(RESPONSE_CODE.UNAUTHORIZED, ACCESS_TOKEN_REQUIRED)
    );
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return next(new ApiError(RESPONSE_CODE.UNAUTHORIZED, INVALID_TOKEN_FORMAT));
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    next(new ApiError(RESPONSE_CODE.UNAUTHORIZED, INVALID_OR_EXPIRED_TOKEN));
  }
};

module.exports = auth;
