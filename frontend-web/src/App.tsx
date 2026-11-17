import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Servicios from './pages/Servicios';
import Especialistas from './pages/Especialistas';

const RutaAdmin = ({ children }: { children: React.ReactNode }) => {
  const rol = localStorage.getItem('rol');
  if (!rol) return <Navigate to="/login" replace />;
  return rol === 'ADMIN' ? <>{children}</> : <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/servicios"
          element={
            <RutaAdmin>
              <Servicios />
            </RutaAdmin>
          }
        />
        <Route
          path="/especialistas"
          element={
            <RutaAdmin>
              <Especialistas />
            </RutaAdmin>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;