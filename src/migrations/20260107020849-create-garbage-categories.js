export async function up(queryInterface, DataTypes) {
  await queryInterface.createTable('garbage_categories', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    name: { type: DataTypes.STRING, unique: true },
    reusePotential: DataTypes.TEXT,
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('garbage_categories');
}
