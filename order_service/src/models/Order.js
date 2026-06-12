const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { ORDER_STATUS } = require('../utils/constants');

const orderSchema = sequelize.define(
  'orders',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    user_id: {
      field: 'user_id',
      type: DataTypes.UUID,
      allowNull: false,
    },

    total_amount: {
      field: 'total_amount',
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },

    status: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: ORDER_STATUS.PENDING,
      validate: {
        isIn: [Object.values(ORDER_STATUS)],
      },
    },
  },
  {
    sequelize,
    modelName: 'Order',
    tableName: 'orders',
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

module.exports = orderSchema;
