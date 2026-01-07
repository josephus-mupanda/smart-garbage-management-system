export async function up(queryInterface, DataTypes) {
  await queryInterface.createTable('garbage_status_history', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    garbageLocationId: {
      type: DataTypes.UUID,
      references: { model: 'garbage_locations', key: 'id' },
    },
    oldStatus: DataTypes.STRING,
    newStatus: DataTypes.STRING,
    changedBy: {
      type: DataTypes.UUID,
      references: { model: 'users', key: 'id' },
    },
    changedAt: DataTypes.DATE,
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('garbage_status_history');
}
