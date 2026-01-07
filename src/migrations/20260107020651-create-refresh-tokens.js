'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('refresh_tokens', {
      token: { type: DataTypes.STRING, primaryKey: true },
      expiresAt: DataTypes.DATE,
      revoked: { type: DataTypes.BOOLEAN, defaultValue: false },
      userId: {
        type: DataTypes.UUID,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('refresh_tokens');
  },
};
