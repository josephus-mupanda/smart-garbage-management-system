require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
    logging: console.log, //logs SQL queries
  },
  test: {
    username: process.env.DB_TEST_USER || process.env.DB_USER,
    password: process.env.DB_TEST_PASSWORD || process.env.DB_PASSWORD,
    database: process.env.DB_TEST_NAME || `${process.env.DB_NAME}_test`,
    host: process.env.DB_TEST_HOST || process.env.DB_HOST,
    port: Number(process.env.DB_TEST_PORT || process.env.DB_PORT) || 5432,
    dialect: 'postgres',
    logging: false,
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
    logging: false,
  },
};
