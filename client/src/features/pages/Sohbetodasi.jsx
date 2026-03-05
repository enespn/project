import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { io } from "socket.io-client";
import "./Sohbetodasi.css";

export default function Sohbetodasi() {
  const { roomId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      const res = await fetch(
        `http://localhost:5000/api/chat/messages/${roomId}`,
        {
          credentials: "include",
        }
      );

      const data = await res.json();
      setMessages(data);
    };

    fetchMessages();


    const newSocket = io("http://localhost:5000", {
      withCredentials: true,
    });

    setSocket(newSocket);


    newSocket.emit("joinRoom", roomId);


    newSocket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });


    return () => {
      newSocket.disconnect();
    };
  }, [roomId]);

 const handleSend = async () => {
    if (!input.trim()) return;

    try {
      const res = await fetch("http://localhost:5000/api/chat/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", 
        body: JSON.stringify({
          roomId,
          text: input,
        }),
      });

      const savedMessage = await res.json();
      console.log("Kaydedilen mesaj:", savedMessage);



    } catch (err) {
      console.error("Mesaj kaydedilirken hata:", err);
    }

    socket.emit("sendMessage", {
      roomId,
      text: input,
    });

    setInput("");
  };

  return (
    <div className="wrapper-chat">
      <div className="container-chat">
        <Link to="/">
          <button className="home-btn-chat">Anasayfa</button>
        </Link>
        <h2 className="header-chat">Sohbet Odası</h2>

        <div className="messages-chat">
          {messages.map((msg) => (
            <div key={msg._id || Math.random()} className="message-bubble-chat">
              <strong>{msg.userId?.fullname || "Sen"}:</strong> {msg.text}
            </div>
          ))}
        </div>

        <div className="input-area-chat">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Mesaj yaz..."
          />
          <button onClick={handleSend}>Gönder</button>
        </div>

      </div>
    </div>
  );
}