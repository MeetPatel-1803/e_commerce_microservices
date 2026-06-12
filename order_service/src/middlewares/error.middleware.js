const { INTERNAL_SERVER_ERROR } = require('../utils/messages');
const logger = require('../utils/logger');

module.exports = (err, req, res, next) => {
  logger.error({
    // requestId: req.requestId,
    message: err.message,
    stack: err.stack,
  });
  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || INTERNAL_SERVER_ERROR,
  });
};
