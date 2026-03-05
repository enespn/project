import React from 'react'
import { useState } from 'react'
import "./Login.css";
import { Link, useNavigate } from 'react-router-dom';

export default function login() {
  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");
  const navigate = useNavigate();



  const handleSubmit = async (e) => {
    e.preventDefault(); 

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();
      if(data.success)
      {
        navigate("/");
      }

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className='wrapper-login'>
      <div className='container-login'>

        <h2 className='header-login'>Giriş Yap</h2>

        <form onSubmit={handleSubmit}>
          <div className='email-login'>
            <label>E-Posta</label>
            <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} required />
          </div>

          <div className="password-login">
            <label>Şifre</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button className='login-btn-login' type='submit'>Giriş Yap</button>
        </form>

        <Link to="/register">
          Kayıt Ol
        </Link>

      </div>
    </div>
  )
}
