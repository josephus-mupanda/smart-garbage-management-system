export async function up(queryInterface) {
  await queryInterface.bulkInsert('garbage_categories', [
    { name: 'Plastic', createdAt: new Date(), updatedAt: new Date() },
    { name: 'Organic', createdAt: new Date(), updatedAt: new Date() },
    { name: 'Metal', createdAt: new Date(), updatedAt: new Date() },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('garbage_categories', {});
}
