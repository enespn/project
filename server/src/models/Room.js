const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  userlimit: {
    type: Number,
    default: 200
  },
  users: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],
  timelimit: {
    type: Number,
    default: 60
  }
}, { timestamps: true });

module.exports = mongoose.model("Room", roomSchema);