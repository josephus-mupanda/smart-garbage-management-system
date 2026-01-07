import { v4 as uuid } from 'uuid';

export async function up(queryInterface) {
  await queryInterface.bulkInsert('cities', [
    {
      id: uuid(),
      name: 'Kigali',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuid(),
      name: 'Huye',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('cities', {});
}
