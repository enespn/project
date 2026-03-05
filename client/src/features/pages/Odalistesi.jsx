import React from 'react'
import "./OdaListesi.css";
import { useEffect } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";

export default function odalistesi() {
  const navigate = useNavigate();
  const [rooms , setRooms] = useState([]);

  useEffect(()=>{
    const fetchRooms = async() => {
      try {
        const res = await fetch("http://localhost:5000/api/chat/listrooms", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials : "include",
        });

        const data = await res.json();
        setRooms(data);

      } catch (error) {
        console.log(error);
      }

    }
    
    
    fetchRooms();
  }, []);

  return (
    <div className="wrapper-odalistesi">
      <div className="container-odalistesi">
        <Link to="/">
          <button className="home-btn-odalistesi">Anasayfa</button>
        </Link>
        <h2 className="header-odalistesi">Oda Listesi</h2>

        <div className="rooms-odalistesi">
          {rooms.map((room) => (
            <div key={room._id} className="room-card-odalistesi" onClick={()=>navigate(`/sohbetodasi/${room._id}`)}>
              <h3 className="room-title-odalistesi">{room.name}</h3>
              <p className="room-desc-odalistesi">{room.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
