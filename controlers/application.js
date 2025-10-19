const chalk = require("chalk");
const Application = require("../models/Application");

async function getApplications() {
  try {
    const application = await Application.find().sort({ time: -1 });
    return application;
  } catch (error) {
    console.error(chalk.red("Ошибка при получении заявок:", error));
    throw error;
  }
}

async function addApplication({ fullname, phone, problem }) {
  try {
    await Application.create({ fullname, phone, problem });
    console.log(chalk.green("Заявка успешно создана!"));
  } catch (error) {
    console.error(chalk.red("Ошибка при создании заявки:", error));
    throw error;
  }
}

module.exports = { getApplications, addApplication };
