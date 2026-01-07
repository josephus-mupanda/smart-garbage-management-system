'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('field_operation_locations', {
      fieldOperationId: {
        type: DataTypes.UUID,
        references: {
          model: 'field_operations',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      garbageLocationId: {
        type: DataTypes.UUID,
        references: {
          model: 'garbage_locations',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('field_operation_locations');
  },
};
