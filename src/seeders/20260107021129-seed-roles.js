/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

const { v4: uuid } = require('uuid');

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      'roles',
      [
        { id: uuid(), name: 'ADMIN', createdAt: new Date(), updatedAt: new Date() },
        { id: uuid(), name: 'AGENT', createdAt: new Date(), updatedAt: new Date() },
      ],
      { ignoreDuplicates: true },
    );
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('roles', {});
  },
};
