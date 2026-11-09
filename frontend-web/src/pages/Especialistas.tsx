import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../pages/Dashboard.css';
import './Especialistas.css'; // Reutilizamos los estilos de la tabla y modal
import logo from '../assets/logo.png';

interface Especialista {
  id_especialista?: string;
  nombre: string;
  horario_laboral: any; // Por ahora lo dejamos como any para flexibilidad
}

const Especialistas: React.FC = () => {
  const navigate = useNavigate();

  const [especialistas, setEspecialistas] = useState<Especialista[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Estados del Modal (Crear/Editar)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [nuevoEspecialista, setNuevoEspecialista] = useState<Especialista>({
    nombre: '',
    horario_laboral: { turno: 'Mañana' }, // Ejemplo de estructura inicial
  });
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Estados del Modal (Eliminar)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [especialistaAEliminar, setEspecialistaAEliminar] = useState<string | null>(null);

  const fetchEspecialistas = async () => {
    try {
      const response = await fetch('http://localhost:3001/especialistas');
      if (!response.ok) throw new Error('Error al obtener especialistas');
      const data = await response.json();
      setEspecialistas(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEspecialistas();
  }, []);

  const cerrarSesion = () => navigate('/login');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'turno') {
      setNuevoEspecialista({
        ...nuevoEspecialista,
        horario_laboral: { turno: value }
      });
    } else {
      setNuevoEspecialista({ ...nuevoEspecialista, [name]: value });
    }
  };

  const abrirModalNuevo = () => {
    setNuevoEspecialista({ nombre: '', horario_laboral: { turno: 'Mañana' } });
    setIsModalOpen(true);
  };

  const editarEspecialista = (especialista: Especialista) => {
    setNuevoEspecialista(especialista);
    setIsModalOpen(true);
  };

  const handleGuardarEspecialista = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const url = nuevoEspecialista.id_especialista
        ? `http://localhost:3001/especialistas/${nuevoEspecialista.id_especialista}`
        : 'http://localhost:3001/especialistas';

      const response = await fetch(url, {
        method: nuevoEspecialista.id_especialista ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoEspecialista),
      });

      if (!response.ok) throw new Error('Error al guardar especialista');

      setIsModalOpen(false);
      fetchEspecialistas();
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const confirmarEliminacion = (id: string) => {
    setEspecialistaAEliminar(id);
    setIsDeleteModalOpen(true);
  };

  const eliminarEspecialista = async () => {
    if (especialistaAEliminar) {
      try {
        const response = await fetch(`http://localhost:3001/especialistas/${especialistaAEliminar}`, {
          method: 'DELETE',
        });
        if (!response.ok) throw new Error('Error al eliminar');
        setIsDeleteModalOpen(false);
        fetchEspecialistas();
      } catch (err: any) {
        alert("Error: " + err.message);
      }
    }
  };

  // Estado para el menú hamburguesa
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="Logo CitaPro" className="sidebar-logo" />
          <button className="hamburger-btn" onClick={toggleMenu}>☰</button>
        </div>
        <nav className={`menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="/dashboard" className="menu-item">Calendario</a>
          <a href="/servicios" className="menu-item">Servicios</a>
          <a href="/especialistas" className="menu-item active">Especialistas</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <h2>Catálogo de Especialistas</h2>
          <div className="header-actions">
            <button className="btn-primary" onClick={abrirModalNuevo}>+ Nuevo Especialista</button>
            <button className="btn-logout" onClick={cerrarSesion}>Cerrar Sesión</button>
          </div>
        </header>

        <div className="calendar-card servicios-card">
          {loading && <div className="estado-mensaje">Cargando especialistas...</div>}
          {error && <div className="estado-mensaje error-text">Error: {error}</div>}

          {!loading && !error && especialistas.length === 0 ? (
            <div className="estado-mensaje"><p>No hay especialistas registrados.</p></div>
          ) : (
            !loading && !error && (
              <table className="servicios-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Turno Laboral</th>
                    <th className="th-acciones">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {especialistas.map((esp) => (
                    <tr key={esp.id_especialista}>
                      <td>{esp.nombre}</td>
                      <td>{esp.horario_laboral?.turno || 'No definido'}</td>
                      <td className="acciones-col">
                        <button className="btn-icon" onClick={() => editarEspecialista(esp)}>✏️</button>
                        <button className="btn-icon btn-danger" onClick={() => esp.id_especialista && confirmarEliminacion(esp.id_especialista)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          )}
        </div>
      </main>

      {/* Modal Crear/Editar */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{nuevoEspecialista.id_especialista ? 'Editar Especialista' : 'Agregar Nuevo Especialista'}</h3>
            <form onSubmit={handleGuardarEspecialista}>
              <div className="form-group">
                <label>Nombre del Especialista</label>
                <input
                  type="text"
                  name="nombre"
                  value={nuevoEspecialista.nombre}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="Ej. Dr. Juan Pérez"
                />
              </div>
              <div className="form-group">
                <label>Turno Laboral</label>
                <select 
                  name="turno" 
                  value={nuevoEspecialista.horario_laboral?.turno || 'Mañana'} 
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="Mañana">Mañana (08:00 - 14:00)</option>
                  <option value="Tarde">Tarde (14:00 - 20:00)</option>
                  <option value="Completo">Tiempo Completo</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-cancel">Cancelar</button>
                <button type="submit" disabled={isSaving} className="btn-submit">
                  {isSaving ? 'Guardando...' : (nuevoEspecialista.id_especialista ? 'Actualizar' : 'Guardar')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Eliminar */}
      {isDeleteModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '350px' }}>
            <h3>Confirmar Eliminación</h3>
            <p style={{ color: '#4B5563', marginBottom: '25px', fontSize: '15px' }}>
              ¿Estás seguro de que deseas eliminar este especialista?
            </p>
            <div className="modal-actions">
              <button type="button" onClick={() => setIsDeleteModalOpen(false)} className="btn-cancel">Cancelar</button>
              <button type="button" onClick={eliminarEspecialista} className="btn-submit" style={{ backgroundColor: '#EF4444' }}>Sí, Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Especialistas;