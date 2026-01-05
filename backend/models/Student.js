const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  branch: String,
  cgpa: Number,
  skills: [String],
  placed: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Student", studentSchema);
