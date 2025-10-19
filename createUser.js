require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

async function createUser() {
  try {
    if (!process.env.DB_URL) {
      throw new Error("❌ Не найдена переменная DB_URL в .env");
    }

    await mongoose.connect(process.env.DB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Подключение к DB прошло успешно");

    const existingUser = await User.findOne({
      username: "operator@clinic.com",
    });
    if (existingUser) {
      console.log("Пользователь уже существует:", existingUser.username);
      return mongoose.disconnect();
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    const user = new User({
      username: "operator@clinic.com",
      password: hashedPassword,
    });

    await user.save();
    console.log("✅ Пользователь создан:", user.username);

    mongoose.disconnect();
  } catch (err) {
    console.error("❌ Ошибка при создании пользователя:", err);
  }
}

createUser();
