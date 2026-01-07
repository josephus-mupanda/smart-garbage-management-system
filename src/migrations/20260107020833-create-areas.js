export async function up(queryInterface, DataTypes) {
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
}

export async function down(queryInterface) {
  await queryInterface.dropTable('areas');
}
