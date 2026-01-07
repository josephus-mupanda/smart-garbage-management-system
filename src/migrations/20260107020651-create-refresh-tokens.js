export async function up(queryInterface, DataTypes) {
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
}

export async function down(queryInterface) {
  await queryInterface.dropTable('refresh_tokens');
}
