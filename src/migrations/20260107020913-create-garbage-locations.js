'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('garbage_locations', {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      description: DataTypes.TEXT,
      coordinates: DataTypes.JSONB,
      status: {
        type: DataTypes.ENUM('REPORTED', 'INSPECTED', 'COLLECTED'),
        defaultValue: 'REPORTED',
      },
      areaId: {
        type: DataTypes.UUID,
        references: { model: 'areas', key: 'id' },
      },
      createdBy: {
        type: DataTypes.UUID,
        references: { model: 'users', key: 'id' },
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('garbage_locations');
  },
};
