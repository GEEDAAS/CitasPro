import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BOOKING_URL } from '../config/api';
import '../pages/Dashboard.css'; 
import './Servicios.css'; 
import logo from '../assets/logo.png'; 

interface Servicio {
  id_servicio?: string; 
  nombre: string;
  duracion_minutos: number;
  precio: number;
}

const Servicios: React.FC = () => {
  const navigate = useNavigate();
  
  // Estados para la tabla y datos
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Estados para el Modal
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [nuevoServicio, setNuevoServicio] = useState<Servicio>({
    nombre: '',
    duracion_minutos: 30,
    precio: 0
  });
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const fetchServicios = async () => {
    try {
      const response = await fetch(`${BOOKING_URL}/servicios`);
      if (!response.ok) {
        throw new Error('Error al obtener los servicios');
      }
      const data = await response.json();
      setServicios(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  const cerrarSesion = () => {
    navigate('/login');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNuevoServicio({
      ...nuevoServicio,
      [name]: name === 'nombre' ? value : Number(value)
    });
  };

  // Función para abrir el modal en modo edición
  const editarServicio = (servicio: Servicio) => {
    setNuevoServicio(servicio); // Llenamos el formulario con los datos a editar
    setIsModalOpen(true);
  };

  // Función para guardar (crear o actualizar)
  const handleGuardarServicio = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsSaving(true);
    
    try {
      const url = nuevoServicio.id_servicio 
        ? `${BOOKING_URL}/servicios/${nuevoServicio.id_servicio}` // Ruta PUT para actualizar
        : `${BOOKING_URL}/servicios`; // Ruta POST para crear nuevo
        
      const response = await fetch(url, {
        method: nuevoServicio.id_servicio ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nuevoServicio),
      });

      if (!response.ok) throw new Error('Error al guardar el servicio');

      setIsModalOpen(false);
      setNuevoServicio({ nombre: '', duracion_minutos: 30, precio: 0 }); // Limpiar formulario
      fetchServicios(); // Recargar tabla

    } catch (err: any) {
      alert("Hubo un problema al guardar el servicio: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Función para abrir el modal vacío (Nuevo Servicio)
  const abrirModalNuevo = () => {
    setNuevoServicio({ nombre: '', duracion_minutos: 30, precio: 0 }); // Limpiamos primero
    setIsModalOpen(true);
  };

  // Función para abrir el modal de confirmación
  const confirmarEliminacion = (id: string) => {
    setServicioAEliminar(id);
    setIsDeleteModalOpen(true);
  };

  // NUEVA FUNCIÓN PARA ELIMINAR (Se llama desde el modal)
  const eliminarServicio = async () => {
    if (servicioAEliminar) {
      try {
        const response = await fetch(`${BOOKING_URL}/servicios/${servicioAEliminar}`, {
          method: 'DELETE',
        });
        if (!response.ok) throw new Error('Error al eliminar');
        
        setIsDeleteModalOpen(false); // Cierra el modal
        setServicioAEliminar(null);  // Limpia el estado
        fetchServicios(); // Recarga la tabla automáticamente
      } catch (err: any) {
        alert("Hubo un problema al eliminar: " + err.message);
      }
    }
  };

  // Estado para el menú hamburguesa
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Estados para controlar el Modal de Eliminar Servicio
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [servicioAEliminar, setServicioAEliminar] = useState<string | null>(null);

  return (
    <div className="dashboard-layout">
      {/* Barra Lateral (Sidebar) */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="Logo CitaPro" className="sidebar-logo" />
          <button className="hamburger-btn" onClick={toggleMenu}>☰</button>
        </div>
        <nav className={`menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="/dashboard" className="menu-item">Calendario</a>
          <a href="/servicios" className="menu-item active">Servicios</a>
          <a href="/especialistas" className="menu-item">Especialistas</a>
        </nav>
      </aside>

      {/* Contenido Principal */}
      <main className="main-content">
        <header className="dashboard-header">
          <h2>Catálogo de Servicios</h2>
          <div className="header-actions">
            <button className="btn-primary" onClick={abrirModalNuevo}>
              + Nuevo Servicio
            </button>
            <button className="btn-logout" onClick={cerrarSesion}>Cerrar Sesión</button>
          </div>
        </header>
        
        {/* Contenedor de la tabla */}
        <div className="calendar-card servicios-card">
          {loading && <div className="estado-mensaje">Cargando servicios...</div>}
          {error && <div className="estado-mensaje error-text">Error: {error}</div>}

          {!loading && !error && servicios.length === 0 ? (
            <div className="estado-mensaje">
              <p>No hay servicios registrados en la base de datos.</p>
            </div>
          ) : (
            !loading && !error && (
              <table className="servicios-table">
                <thead>
                  <tr>
                    <th>Servicio</th>
                    <th>Duración</th>
                    <th>Precio</th>
                    <th className="th-acciones">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {servicios.map((servicio) => (
                    <tr key={servicio.id_servicio}>
                      <td>{servicio.nombre}</td>
                      <td>{servicio.duracion_minutos} min</td>
                      <td>${servicio.precio}</td>
                      <td className="acciones-col">
                        <button className="btn-icon" onClick={() => editarServicio(servicio)}>
                          ✏️
                        </button>
                        <button 
                          className="btn-icon btn-danger" 
                          onClick={() => servicio.id_servicio && confirmarEliminacion(servicio.id_servicio)}>
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          )}
        </div>
      </main>

      {/* --- MODAL PARA NUEVO/EDITAR SERVICIO --- */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            {/* Si tiene ID es Editar, si no, es Agregar */}
            <h3>{nuevoServicio.id_servicio ? 'Editar Servicio' : 'Agregar Nuevo Servicio'}</h3>
            
            <form onSubmit={handleGuardarServicio}>
              <div className="form-group">
                <label>Nombre del Servicio</label>
                <input 
                  type="text" 
                  name="nombre" 
                  value={nuevoServicio.nombre} 
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="Ej. Limpieza Dental"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Duración (min)</label>
                  <input 
                    type="number" 
                    name="duracion_minutos" 
                    value={nuevoServicio.duracion_minutos} 
                    onChange={handleInputChange}
                    required
                    min="5" step="5"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Precio ($)</label>
                  <input 
                    type="number" 
                    name="precio" 
                    value={nuevoServicio.precio} 
                    onChange={handleInputChange}
                    required
                    min="0" step="1"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="btn-cancel"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  disabled={isSaving}
                  className="btn-submit"
                >
                  {/* CAMBIAMOS EL TEXTO DEL BOTÓN */}
                  {isSaving ? 'Guardando...' : (nuevoServicio.id_servicio ? 'Actualizar' : 'Guardar')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL PARA CONFIRMAR ELIMINACIÓN --- */}
      {isDeleteModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '350px' }}>
            <h3>Confirmar Eliminación</h3>
            <p style={{ color: '#4B5563', marginBottom: '25px', fontSize: '15px' }}>
              ¿Estás seguro de que deseas eliminar este servicio? Esta acción no se puede deshacer.
            </p>
            <div className="modal-actions">
              <button 
                type="button" 
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setServicioAEliminar(null);
                }}
                className="btn-cancel"
              >
                Cancelar
              </button>
              <button 
                type="button" 
                onClick={eliminarServicio}
                className="btn-submit"
                style={{ backgroundColor: '#EF4444' }} /* Rojo para la acción de peligro */
              >
                Sí, Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Servicios;