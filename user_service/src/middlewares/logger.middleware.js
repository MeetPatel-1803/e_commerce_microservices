const logger = require('../utils/logger');

const requestLogger = (req, res, next) => {
  logger.info({
    method: req.method,
    url: req.originalUrl,
  });

  next();
};

module.exports = requestLogger;
