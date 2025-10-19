const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  phone: { type: String, required: true },
  problem: { type: String },
  time: {
    type: String,
    default: () => {
      const d = new Date();
      return d.toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
  },
});

const Application = mongoose.model("Application", ApplicationSchema);

module.exports = Application;
