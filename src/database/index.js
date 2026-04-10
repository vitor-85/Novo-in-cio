const Sequelize = require('sequelize');
const dbConfig = require('../config/database');

const User = require('./models/User');
const Task = require('./models/Task');

const connection = new Sequelize(dbConfig.development);

const models = [User, Task];

models.forEach(model => model.init(connection));
models.forEach(model => model.associate && model.associate(connection.models));

module.exports = connection;