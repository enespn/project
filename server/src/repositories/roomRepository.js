const Room = require("../models/Room");

async function findByName(name) {
  return Room.findOne({ name });
}

async function createRoom(data) {
  return Room.create(data);
}

async function findAll() {
  return Room.find();
}

async function findById(id) {
  return Room.findById(id);
}

async function save(room) {
  return room.save();
}

module.exports = {
  findByName,
  createRoom,
  findAll,
  findById,
  save,
};

