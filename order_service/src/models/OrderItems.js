const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const orderItemSchema = sequelize.define(
  'orderitems',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    order_id: {
      field: 'order_id',
      type: DataTypes.UUID,
      allowNull: false,
    },
    product_id: {
      field: 'product_id',
      type: DataTypes.UUID,
      allowNull: false,
    },
    product_name: {
      field: 'product_name',
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
      },
    },
    unit_price: {
      field: 'unit_price',
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    total_price: {
      field: 'total_price',
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },
  },
  {
    sequelize,
    modelName: 'OrderItem',
    tableName: 'order_items',
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

module.exports = orderItemSchema;
