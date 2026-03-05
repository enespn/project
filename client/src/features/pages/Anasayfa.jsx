import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Anasayfa.css";

export default function AnaSayfa() {

  const navigate = useNavigate();
  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include", 
      });

      const data = await res.json();

      console.log(data);
      navigate("/login");

    } catch (error) {
      console.log(error);
    }
  };



  return (
    <div className="wrapper-anasayfa">
      <div className="container-anasayfa">
        <h1 className="header-anasayfa">200</h1>

        <div className="buttons-anasayfa">
          <Link to="/odaolustur">
            <button className="menu-btn-anasayfa">Oda Oluştur</button>
          </Link>

          <Link to="/odalistesi">
            <button className="menu-btn-anasayfa">Odaya Katıl</button>
          </Link>

          <button className="menu-btn-anasayfa" onClick={handleSubmit}>Çıkış Yap</button>
        </div>
      </div>
    </div>
  );
}
