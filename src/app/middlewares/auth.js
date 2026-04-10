const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const auth = req.headers.authorization;

  if (!auth) return res.status(401).json({ error: 'Token não fornecido' });

  const [, token] = auth.split(' ');

  try {
    const decoded = jwt.verify(token, 'secret');
    req.userId = decoded.id;
    return next();
  } catch {
    return res.status(401).json({ error: 'Token inválido' });
  }
};