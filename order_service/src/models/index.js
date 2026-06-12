const Order = require('./Order.js');
const OrderItem = require('./OrderItems.js');

Order.hasMany(OrderItem, {
  foreignKey: 'order_id',
  as: 'items',
});

OrderItem.belongsTo(Order, {
  foreignKey: 'order_id',
});

module.exports = {
  Order,
  OrderItem,
};
