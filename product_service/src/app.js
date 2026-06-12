const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { successResponseWithoutData } = require('./utils/response');
const { META_CODE } = require('./utils/constants');
const { PRODUCT_SERVICE_RUNNING } = require('./utils/messages');
const errorMiddleware = require('./middlewares/error.middleware');
const apiRoutes = require('./routes/api');
const requestLogger = require('./middlewares/logger.middleware');
const logger = require('./utils/logger');
const sequelize = require('./config/database');
// const requestId = require("./middlewares/requestId.middleware");
// Triggering nodemon reload to pick up updated .env

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(requestLogger);
// app.use(requestId);

app.use('/api/', apiRoutes);
app.use(errorMiddleware);

app.get('/health', (req, res) => {
  successResponseWithoutData(res, META_CODE.SUCCESS, PRODUCT_SERVICE_RUNNING);
});

app.get('/ready', async (req, res) => {
  try {
    await sequelize.authenticate();
    return res.status(200).json({
      success: true,
    });
  } catch (err) {
    logger.error('❌ Database connection error:', err);
    return res.status(503).json({
      success: false,
    });
  }
});

module.exports = app;
