import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AUTH_URL } from '../config/api';
import '../pages/Login.css';
import logo from '../assets/logo.png';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const manejarEnvio = async (evento: React.FormEvent) => {
    evento.preventDefault();
    try {
      const respuesta = await fetch(`${AUTH_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, password })
      });
      const datos = await respuesta.json();
      
      if (datos.exito) {
        if (datos.rol === 'CLIENTE') {
          alert('Esta plataforma web es exclusiva para administradores y especialistas. Usa la app móvil.');
          return;
        }

        // Guardamos el rol ('ADMIN' o 'ESPECIALISTA') y el correo en localStorage
        localStorage.setItem('rol', datos.rol);
        localStorage.setItem('correo', correo.trim());
        navigate('/dashboard');
      } else {
        alert('Credenciales incorrectas. Intenta de nuevo.');
      }
    } catch (error) {
      console.error(error);
      alert('Error de conexión con el backend.');
    }
  };

  return (
    <div className="login-container-page">
      <div className="login-card">
        <img src={logo} alt="Logo CitaPro" className="logo-image" />
        <form className="login-form" onSubmit={manejarEnvio}>
          <div className="input-group">
            <label>CORREO:</label>
            <input 
              type="email" 
              placeholder="admin@citapro.com" 
              required 
              value={correo}
              onChange={(e) => setCorreo(e.target.value)} 
            />
          </div>
          <div className="input-group">
            <label>CONTRASEÑA:</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button type="submit" className="btn-ingresar">INGRESAR</button>
        </form>
      </div>
    </div>
  );
}