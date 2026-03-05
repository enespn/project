const roomRepository = require("../repositories/roomRepository");
const messageRepository = require("../repositories/messageRepository");

async function createRoom({ roomname, roomdesc }) {
  const existingRoom = await roomRepository.findByName(roomname);
  if (existingRoom) {
    return {
      statusCode: 400,
      payload: { message: "Halihazırda bu isimle bir oda bulunuyor!" },
    };
  }

  await roomRepository.createRoom({
    name: roomname,
    description: roomdesc,
    users: [],
  });

  return {
    statusCode: 201,
    payload: { message: "room created successfully" },
  };
}

async function listRooms() {
  const rooms = await roomRepository.findAll();
  return {
    statusCode: 200,
    payload: rooms,
  };
}

async function getMessagesForRoom({ roomId, userId }) {
  const room = await roomRepository.findById(roomId);
  if (!room) {
    return {
      statusCode: 404,
      payload: { message: "Oda bulunamadı" },
    };
  }

  const isUserInRoom = room.users.some(
    (id) => id.toString() === userId,
  );

  if (!isUserInRoom) {
    room.users.push(userId);
    await roomRepository.save(room);
  }

  const messages = await messageRepository.findByRoomIdWithUser(roomId);

  return {
    statusCode: 200,
    payload: messages,
  };
}

async function createMessage({ roomId, text, userId }) {
  if (!roomId || !text || !text.trim()) {
    return {
      statusCode: 400,
      payload: { message: "roomId ve text zorunludur" },
    };
  }

  const room = await roomRepository.findById(roomId);
  if (!room) {
    return {
      statusCode: 404,
      payload: { message: "Oda bulunamadı" },
    };
  }

  const created = await messageRepository.createMessage({
    text: text.trim(),
    roomId,
    userId,
  });

  const populated = await messageRepository.findByIdWithUser(created._id);

  return {
    statusCode: 201,
    payload: populated,
  };
}

module.exports = {
  createRoom,
  listRooms,
  getMessagesForRoom,
  createMessage,
};

