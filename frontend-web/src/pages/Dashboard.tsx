import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BOOKING_URL } from '../config/api';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import '../pages/Dashboard.css';
import logo from '../assets/logo.png';

export default function Dashboard() {
  const navigate = useNavigate();

  // Leemos el rol y correo de la sesión actual
  const rol = localStorage.getItem('rol');
  const correoLogueado = localStorage.getItem('correo');

  const [citas, setCitas] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [citaSeleccionada, setCitaSeleccionada] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Si no hay sesión activa, regresamos al login
    if (!rol) {
      navigate('/login');
      return;
    }

    const fetchCitas = async () => {
      try {
        const response = await fetch(`${BOOKING_URL}/citas`);
        if (response.ok) {
          const data = await response.json();

          // Si es ESPECIALISTA, filtramos para mostrar solo sus citas asignadas
          const citasFiltradas = rol === 'ESPECIALISTA'
            ? data.filter((cita: any) => cita.especialista?.correo?.toLowerCase() === correoLogueado?.toLowerCase())
            : data;

          const eventosFormateados = citasFiltradas.map((cita: any) => ({
            id: cita.id_cita,
            title: `${cita.servicio?.nombre || 'Servicio'} - ${cita.especialista?.nombre || 'Especialista'}`,
            start: `${cita.fecha_cita}T${cita.hora_inicio}`,
            end: `${cita.fecha_cita}T${cita.hora_fin}`,
            backgroundColor: cita.estado === 'Cancelada' ? '#DC2626' : '#0056D2',
          }));

          setCitas(eventosFormateados);
        }
      } catch (e) {
        console.error('Error al cargar las citas reales:', e);
      }
    };

    fetchCitas();
  }, [rol, correoLogueado, navigate]);

  const cerrarSesion = () => {
    localStorage.removeItem('rol');
    localStorage.removeItem('correo');
    navigate('/login');
  };

  const handleEventClick = (clickInfo: any) => {
    setCitaSeleccionada({
      titulo: clickInfo.event.title,
      inicio: clickInfo.event.start?.toLocaleString(),
      fin: clickInfo.event.end ? clickInfo.event.end.toLocaleString() : 'No especificado'
    });
    setIsModalOpen(true);
  };

  const cerrarModal = () => {
    setIsModalOpen(false);
    setCitaSeleccionada(null);
  };

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="dashboard-layout">
      {/* Barra Lateral (Sidebar) */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="Logo CitaPro" className="sidebar-logo" />
          <button className="hamburger-btn" onClick={toggleMenu}>
            ☰
          </button>
        </div>

        {/* Los enlaces de catálogos solo se muestran al ADMIN */}
        <nav className={`menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="/dashboard" className="menu-item active">Calendario</a>
          {rol === 'ADMIN' && (
            <>
              <a href="/servicios" className="menu-item">Servicios</a>
              <a href="/especialistas" className="menu-item">Especialistas</a>
            </>
          )}
        </nav>
      </aside>

      {/* Contenido Principal (Calendario) */}
      <main className="main-content">
        <header className="dashboard-header">
          <h2>{rol === 'ESPECIALISTA' ? 'Mi Agenda de Citas' : 'Panel de Control / Calendario'}</h2>
          <button className="btn-logout" onClick={cerrarSesion}>Cerrar Sesión</button>
        </header>
        
        <div className="calendar-card" style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px' }}>
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin] as any}
            initialView="timeGridWeek"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay'
            }}
            slotMinTime="08:00:00"
            slotMaxTime="20:00:00"
            allDaySlot={false}
            events={citas}
            eventClick={handleEventClick}
            height="auto"
            locale="es"
          />
        </div>
      </main>

      {/* Modal para detalles de la cita */}
      {isModalOpen && citaSeleccionada && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '350px' }}>
            <h3 style={{ marginTop: 0, color: '#111827', marginBottom: '20px' }}>Detalles de la Cita</h3>
            
            <div style={{ marginBottom: '20px', color: '#4B5563', fontSize: '15px', lineHeight: '1.6' }}>
              <p style={{ margin: '5px 0' }}><strong>Cita:</strong> {citaSeleccionada.titulo}</p>
              <p style={{ margin: '5px 0' }}><strong>Inicio:</strong> {citaSeleccionada.inicio}</p>
              <p style={{ margin: '5px 0' }}><strong>Fin:</strong> {citaSeleccionada.fin}</p>
            </div>

            <div className="modal-actions" style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                type="button" 
                onClick={cerrarModal} 
                style={{ backgroundColor: '#0056D2', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}