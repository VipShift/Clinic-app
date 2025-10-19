const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../constants");

async function userLogin({ email, password }) {
  try {
    const user = await User.findOne({ username: email });
    if (!user) throw new Error("Пользователь не найден");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Неверный пароль");

    const token = jwt.sign(
      { id: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: "30d" }
    );

    return { success: true, token };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

module.exports = { userLogin };
