/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

const { v4: uuid } = require('uuid');

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      'cities',
      [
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
      ],
      { ignoreDuplicates: true },
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('cities', {});
  },
};
