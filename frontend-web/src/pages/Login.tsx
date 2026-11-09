import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../pages/Login.css'; // Importamos su propio CSS
import logo from '../assets/logo.png'; // Asegúrate de que la ruta de la imagen sea correcta

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // Herramienta de react-router-dom para cambiar de pantalla

  const manejarEnvio = async (evento: React.FormEvent) => {
    evento.preventDefault();
    try {
      const respuesta = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, password_hash: password })
      });
      const datos = await respuesta.json();
      
      if (datos.exito) {
        // En lugar de cambiar una variable, usamos navigate() para ir al Dashboard
        navigate('/dashboard');
      } else {
        alert('Credenciales incorrectas. Intenta de nuevo.');
      }
    } catch (error) {
      console.error(error);
      alert('Error de conexión con el backend.');
    }
  }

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