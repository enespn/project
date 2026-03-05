import {useState, React} from 'react'
import "./OdaOlustur.css";
import { Link, useNavigate } from "react-router-dom";

export default function odaolustur() {
  const [roomname, setRoomname] = useState("");
  const [roomdesc, setRoomdesc] = useState("");
  const navigate = useNavigate(); 

  const handleSubmit = async(e) => {
    try {
      e.preventDefault();
      const res = await fetch("http://localhost:5000/api/chat/createroom", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          roomname,
          roomdesc,
        }),
      });

      const data = res.json();
      console.log(data);

      navigate("/odalistesi");
      


    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div className="wrapper-odaolustur">
      <div className="container-odaolustur">
        <Link to="/">
          <button className="home-btn-odaolustur">Anasayfa</button>
        </Link>
        <h2 className="header-odaolustur">Oda Oluştur</h2>

        <form className="form-odaolustur" onSubmit={handleSubmit}>
          <div className="roomname-odaolustur">
            <label className="label-odaolustur">Oda Adı</label>
            <input className="input-odaolustur" type="text" value={roomname} onChange={(e) => setRoomname(e.target.value)} required />
          </div>

          <div className="roomdesc-odaolustur">
            <label className="label-odaolustur">Oda Açıklaması</label>
            <textarea className="textarea-odaolustur" value={roomdesc} onChange={(e) => setRoomdesc(e.target.value)} required />
          </div>

          <button className="button-odaolustur" type="submit">
            Oluştur
          </button>
        </form>
      </div>
    </div>

  )
}
