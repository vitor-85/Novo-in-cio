const User = require('../../database/models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports = {
  async store(req, res) {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(401).json({ error: 'User not found' });

    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(401).json({ error: 'Invalid password' });

    return res.json({
      user,
      token: jwt.sign({ id: user.id }, 'secret', { expiresIn: '1d' })
    });
  }
};