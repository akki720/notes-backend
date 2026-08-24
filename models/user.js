const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
          title: String,
          content: String
});

module.exports = mongoose.model("Note", userSchema);