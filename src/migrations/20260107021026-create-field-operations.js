export async function up(queryInterface, DataTypes) {
  await queryInterface.createTable('field_operations', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    status: {
      type: DataTypes.ENUM('PLANNED', 'ONGOING', 'COMPLETED'),
      defaultValue: 'PLANNED',
    },
    assignedAgentId: {
      type: DataTypes.UUID,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('field_operations');
}
