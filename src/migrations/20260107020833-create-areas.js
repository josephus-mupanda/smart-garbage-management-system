'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('areas', {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      name: { type: DataTypes.STRING, allowNull: false },
      cityId: {
        type: DataTypes.UUID,
        references: { model: 'cities', key: 'id' },
        onDelete: 'CASCADE',
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('areas');
  },
};
