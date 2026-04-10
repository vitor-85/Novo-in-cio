const Task = require('../../database/models/Task');

module.exports = {
  async index(req, res) {
    const tasks = await Task.findAll({ where: { user_id: req.userId } });
    return res.json(tasks);
  },

  async store(req, res) {
    const task = await Task.create({
      ...req.body,
      user_id: req.userId
    });
    return res.json(task);
  },

  async update(req, res) {
    const task = await Task.findByPk(req.params.id);
    await task.update(req.body);
    return res.json(task);
  },

  async delete(req, res) {
    const task = await Task.findByPk(req.params.id);
    await task.destroy();
    return res.send();
  }
};