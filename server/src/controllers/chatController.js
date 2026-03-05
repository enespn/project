const chatService = require("../services/chatService");

async function createRoom(req, res) {
  try {
    const { roomname, roomdesc } = req.body;
    const result = await chatService.createRoom({ roomname, roomdesc });
    return res.status(result.statusCode).json(result.payload);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function listRooms(req, res) {
  try {
    const result = await chatService.listRooms();
    return res.status(result.statusCode).json(result.payload);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getMessages(req, res) {
  try {
    const { roomId } = req.params;
    const userId = req.user.id;
    const result = await chatService.getMessagesForRoom({ roomId, userId });
    return res.status(result.statusCode).json(result.payload);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function createMessage(req, res) {
  try {
    const { roomId, text } = req.body;
    const userId = req.user.id;
    const result = await chatService.createMessage({ roomId, text, userId });
    return res.status(result.statusCode).json(result.payload);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports = {
  createRoom,
  listRooms,
  getMessages,
  createMessage,
};

