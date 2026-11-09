import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    marginTop: 80,
    marginBottom: 10,
  },
  // NUEVO: Contenedor para centrar los textos
  headerTitleContainer: {
    flex: 1, // Toma todo el espacio disponible a la derecha de la flecha
    alignItems: 'center', // Centra sus elementos hijos
    marginRight: 35, // Compensa el espacio que roba la flecha para que quede 100% al centro
  },
  backButton: {
    padding: 10,
    marginRight: 10,
  },
  backArrow: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Noteworthy',
    textTransform: 'uppercase',
    paddingTop: 50, 
    textAlign: 'center', // Alineación del texto al centro
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Noteworthy',
    textTransform: 'uppercase',
    marginBottom: 10,
    marginTop: 20,
  },
  // --- Estilos para el Calendario simulado ---
  calendarCard: {
    backgroundColor: '#c4d8fa', // Color de tarjeta que definiste
    borderRadius: 16,
    padding: 15,
    marginBottom: 10,
    // Efecto 3D limpio
    shadowColor: "#0056D2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  calendarPlaceholderText: {
    fontSize: 14,
    color: '#111827',
    fontFamily: 'Noteworthy',
    textAlign: 'center',
    paddingVertical: 40, // Espacio simulando un calendario
  },
  // --- Estilos para la cuadrícula de horas ---
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Permite que los botones pasen a la siguiente línea
    justifyContent: 'space-between',
    gap: 10, // Espacio entre botones
  },
  timeButtonContainer: {
    width: '30%', // Tres botones por fila
    borderRadius: 12,
    overflow: 'hidden',
    // Efecto 3D para los botones
    shadowColor: "#0056D2",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  timeButtonGradient: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'Noteworthy',
  },
  // --- Botón final para continuar ---
  nextButtonContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 30,
    shadowColor: "#0056D2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  nextButtonGradient: {
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontFamily: 'Noteworthy',
  }
});