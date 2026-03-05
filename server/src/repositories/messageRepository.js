const Message = require("../models/Message");

async function findByRoomIdWithUser(roomId) {
  return Message.find({ roomId })
    .populate("userId", "fullname")
    .sort({ createdAt: 1 });
}

async function createMessage(data) {
  return Message.create(data);
}

async function findByIdWithUser(id) {
  return Message.findById(id).populate("userId", "fullname");
}

module.exports = {
  findByRoomIdWithUser,
  createMessage,
  findByIdWithUser,
};

