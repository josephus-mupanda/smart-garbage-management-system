export async function up(queryInterface) {
  await queryInterface.bulkInsert('roles', [
    { id: 'uuid-admin', name: 'ADMIN', createdAt: new Date(), updatedAt: new Date() },
    { id: 'uuid-agent', name: 'AGENT', createdAt: new Date(), updatedAt: new Date() },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('roles', {});
}
