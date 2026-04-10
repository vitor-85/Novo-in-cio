const { Router } = require('express');

const UserController = require('./controllers/UserController');
const SessionController = require('./controllers/SessionController');
const TaskController = require('./controllers/TaskController');

const auth = require('./middlewares/auth');

const routes = Router();

routes.post('/users', UserController.store);
routes.post('/sessions', SessionController.store);

routes.use(auth);

routes.get('/tasks', TaskController.index);
routes.post('/tasks', TaskController.store);
routes.put('/tasks/:id', TaskController.update);
routes.delete('/tasks/:id', TaskController.delete);

module.exports = routes;