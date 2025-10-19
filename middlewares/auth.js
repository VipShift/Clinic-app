const { JWT_SECRET } = require("../constants");
const jwt = require("jsonwebtoken");

function auth(req, res, next) {
  const token = req.cookies.token;
  if (!token)
    return res.status(401).json({ success: false, error: "Нет токена" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ success: false, error: "Неверный токен" });
  }
}

module.exports = auth;
