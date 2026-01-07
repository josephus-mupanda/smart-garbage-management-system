/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

const { v4: uuid } = require('uuid');

module.exports = {
  async up(queryInterface) {
    const cities = await queryInterface.sequelize.query(`SELECT id, name FROM cities`, {
      type: 'SELECT',
    });

    const kigali = cities.find((c) => c.name === 'Kigali');
    const huye = cities.find((c) => c.name === 'Huye');

    await queryInterface.bulkInsert(
      'areas',
      [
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
      ],
      { ignoreDuplicates: true },
    );
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('areas', {});
  },
};
