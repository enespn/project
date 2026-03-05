import React, { useState } from 'react'
import "./Register.css"
import { Link, useNavigate } from 'react-router-dom';

export default function register() {
  const[email, setEmail] = useState("");
  const[fullname, setFullname] = useState("");
  const[birthdate, setBirthdate] = useState("");
  const[password, setPassword] = useState("");


  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          email,
          password,
        }),
      });

      const data = await res.json();
      console.log(data);
    } catch (err) {
      console.error(err);
    }
  };






  return (
    <div className='wrapper-register'>
      <div className='container-register'>
        <h2 className='header-register'>Kayıt Ol</h2>
        <form onSubmit={handleSubmit}>
          
          <div className='fullname-register'>
            <label>Ad Soyad</label>
            <input type="text" value={fullname} onChange={(e)=> setFullname(e.target.value)} required />
          </div>


          <div className='email-register'>
            <label>E-Posta</label>
            <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} required />
          </div>

          <div className="password-register">
            <label>Şifre</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button className='register-btn-register' type='submit'>Kayıt Ol</button>
        </form>

        <Link to="/login">
          Giriş Yap
        </Link>
      </div>
    </div>
  )
}
