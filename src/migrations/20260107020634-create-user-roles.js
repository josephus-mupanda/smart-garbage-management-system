export async function up(queryInterface, DataTypes) {
  await queryInterface.createTable('user_roles', {
    userId: {
      type: DataTypes.UUID,
      references: { model: 'users', key: 'id' },
      onDelete: 'CASCADE',
    },
    roleId: {
      type: DataTypes.UUID,
      references: { model: 'roles', key: 'id' },
      onDelete: 'CASCADE',
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('user_roles');
}
