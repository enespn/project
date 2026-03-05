import React from 'react'
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";

import Anasayfa from "../features/pages/Anasayfa";
import Odalistesi from "../features/pages/Odalistesi";
import Odaolustur from "../features/pages/Odaolustur";
import Sohbetodasi from "../features/pages/Sohbetodasi";
import Login from "../features/pages/Login";
import Register from "../features/pages/Register";

export default function AppRoutes() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={
        <ProtectedRoute>
          <Anasayfa />
        </ProtectedRoute>
      } />

      <Route path="/odalistesi" element={
        <ProtectedRoute>
          <Odalistesi />
        </ProtectedRoute>
      } />

      <Route path="/odaolustur" element={
        <ProtectedRoute>
          <Odaolustur />
        </ProtectedRoute>
      } />

      <Route path="/sohbetodasi/:roomId" element={
        <ProtectedRoute>
          <Sohbetodasi />
        </ProtectedRoute>
      } />



    </Routes>
  )
}
