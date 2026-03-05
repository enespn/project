import { useState } from 'react'
import './App.css'
import AppRoutes from "./routes/AppRoutes";
import { useEffect } from "react";
import { io } from "socket.io-client";

function App() {
  const [count, setCount] = useState(0);
  return (
    <AppRoutes />
  )
}

export default App
