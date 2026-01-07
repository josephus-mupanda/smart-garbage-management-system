'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('collected_garbage', {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      categoryId: {
        type: DataTypes.UUID,
        references: { model: 'garbage_categories', key: 'id' },
      },
      garbageLocationId: {
        type: DataTypes.UUID,
        references: { model: 'garbage_locations', key: 'id' },
      },
      quantityKg: DataTypes.FLOAT,
      collectedBy: {
        type: DataTypes.UUID,
        references: { model: 'users', key: 'id' },
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('collected_garbage');
  },
};
