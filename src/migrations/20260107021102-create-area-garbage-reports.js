'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('area_garbage_reports', {
      areaId: {
        type: DataTypes.UUID,
        references: { model: 'areas', key: 'id' },
      },
      totalLocations: DataTypes.INTEGER,
      collected: DataTypes.INTEGER,
      uncollected: DataTypes.INTEGER,
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('area_garbage_reports');
  },
};
