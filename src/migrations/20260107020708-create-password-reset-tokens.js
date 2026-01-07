'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('password_reset_tokens', {
      token: {
        type: DataTypes.STRING,
        primaryKey: true,
      },
      expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      used: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('password_reset_tokens');
  },
};
