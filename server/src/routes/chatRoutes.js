const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const chatController = require("../controllers/chatController");

const router = express.Router();

router.post("/createroom", verifyToken, chatController.createRoom);

router.get("/listrooms", verifyToken, chatController.listRooms);

router.get("/messages/:roomId", verifyToken, chatController.getMessages);

router.post("/messages", verifyToken, chatController.createMessage);

module.exports = router;

