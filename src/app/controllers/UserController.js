const User = require('../../database/models/User');

module.exports = {
async store(req, res) {
  try {
    const { email } = req.body;

    const userExists = await User.findOne({ where: { email } });

    if (userExists) {
      return res.status(400).json({ error: "Email já cadastrado" });
    }

    const user = await User.create(req.body);

    return res.json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao criar usuário" });
  }
}
};