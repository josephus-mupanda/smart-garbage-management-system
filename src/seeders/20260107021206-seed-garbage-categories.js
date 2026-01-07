/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

const { v4: uuid } = require('uuid');

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      'garbage_categories',
      [
        { id: uuid(), name: 'Plastic', createdAt: new Date(), updatedAt: new Date() },
        { id: uuid(), name: 'Organic', createdAt: new Date(), updatedAt: new Date() },
        { id: uuid(), name: 'Metal', createdAt: new Date(), updatedAt: new Date() },
      ],
      { ignoreDuplicates: true },
    );
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('garbage_categories', {});
  },
};
