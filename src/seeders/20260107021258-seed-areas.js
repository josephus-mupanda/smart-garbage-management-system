import { v4 as uuid } from 'uuid';

export async function up(queryInterface) {
  const cities = await queryInterface.sequelize.query(`SELECT id, name FROM cities`, {
    type: 'SELECT',
  });

  const kigali = cities.find((c) => c.name === 'Kigali');
  const huye = cities.find((c) => c.name === 'Huye');

  await queryInterface.bulkInsert('areas', [
    {
      id: uuid(),
      name: 'Gasabo',
      cityId: kigali.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuid(),
      name: 'Kicukiro',
      cityId: kigali.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuid(),
      name: 'Tumba',
      cityId: huye.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('areas', {});
}
