'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Truncate existing products to avoid null constraint violation on user_id
    await queryInterface.bulkDelete('products', null, {});

    await queryInterface.addColumn('products', 'user_id', {
      type: Sequelize.UUID,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('products', 'user_id');
  },
};
