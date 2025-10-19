require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const chalk = require("chalk");
const { addApplication, getApplications } = require("./controlers/application");
const { userLogin } = require("./controlers/users");
const auth = require("./middlewares/auth");
const cookieParser = require("cookie-parser");

const DB_URL = process.env.DB_URL;
const PORT = process.env.PORT || 3500;

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", "views");

app.get("/", (req, res) => {
  res.render("index", { title: "Запись на приём" });
});

app.post("/", async (req, res) => {
  try {
    const { fullname, phone, problem } = req.body;
    await addApplication({ fullname, phone, problem });
    res.json({ success: true });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

app.get("/login", (req, res) => {
  res.render("login", { title: "Login Panel" });
});

app.post("/login", async (req, res) => {
  try {
    const result = await userLogin(req.body);
    if (result.success) {
      res.cookie("token", result.token, {
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
    }
    res.json(result);
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

app.get("/admin", auth, async (req, res) => {
  try {
    const applications = await getApplications();
    res.render("admin", { title: "Admin Panel", applications });
  } catch (error) {
    res.render("admin", { title: "Admin Panel", applications: [] });
  }
});

app.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/");
});

mongoose
  .connect(DB_URL)
  .then(() => {
    console.log(chalk.green("MongoDB подключена успешно!"));
    app.listen(PORT, () => {
      console.log(chalk.bgGreen(`Server is running on port ${PORT}`));
    });
  })
  .catch((err) => {
    console.error(chalk.bgRed("Ошибка подключения к MongoDB:"), err);
  });
