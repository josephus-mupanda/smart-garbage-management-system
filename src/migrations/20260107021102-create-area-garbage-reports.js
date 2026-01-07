export async function up(queryInterface, DataTypes) {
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
}

export async function down(queryInterface) {
  await queryInterface.dropTable('area_garbage_reports');
}
