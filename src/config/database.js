require('dotenv').config();

module.exports = {
  development: {
    dialect: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    username: process.env.DB_USER || 'admin',
    password: process.env.DB_PASS || '123456',
    database: process.env.DB_NAME || 'dev_db',
    port: 5432,
  }
};