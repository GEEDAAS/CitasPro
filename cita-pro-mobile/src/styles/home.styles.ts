import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Fondo de la pantalla basado en (E3F1F7 a 8BAFC2)
    // Nota: El LinearGradient se aplicará en el componente, aquí solo un fallback
    backgroundColor: '#E3F1F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 90, // Mantenemos el margen para que respire
    marginBottom: 20,
  },
  greeting: {
    fontSize: 32, // Podemos hacerla un poco más grande
    color: '#111827',
    fontFamily: 'Noteworthy', // ¡Aplicamos la fuente llamativa!
  },
  logoutButtonContainer: {
    borderRadius: 20,
    overflow: 'hidden', // Necesario para que el degradado respete los bordes curvos
  },
  logoutGradient: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: '#FFFFFF', 
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
    fontFamily: 'Noteworthy', // ¡Nueva fuente aplicada!
  },
  cardsContainer: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#c4d8fa', 
    borderRadius: 16,
    padding: 20, 
    marginBottom: 15,
    
    // --- EFECTO 3D LIMPIO (SOMBRA AZUL) ---
    shadowColor: "#0056D2", // Sombra azul en lugar de negra
    shadowOffset: { width: 0, height: 4 }, // Menos profundidad para evitar que se oscurezca
    shadowOpacity: 0.15, // Más transparente
    shadowRadius: 6,
    elevation: 5, // Elevación moderada en Android
    // -------------------------------------

    minHeight: 120, 
    justifyContent: 'center', 
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    top: 15,
    left: 20,
    right: 20,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#111827', 
    textTransform: 'uppercase',
    fontWeight: 'bold',
    fontFamily: 'Noteworthy', // ¡Nueva fuente aplicada!
  },
  cardTime: {
    fontSize: 12,
    color: '#111827',
    fontWeight: 'bold',
    fontFamily: 'Noteworthy', // ¡Nueva fuente aplicada!
  },
  cardContent: {
    alignItems: 'center', // Centra el texto horizontalmente
    marginTop: 15, // Espacio desde el encabezado (Próxima cita / Hora)
  },
  cardTitle: {
    fontSize: 16,
    color: '#111827',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontFamily: 'Noteworthy', // ¡Nueva fuente aplicada!
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 65,
    height: 65,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    overflow: 'hidden', // Para el degradado
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabText: {
    fontSize: 35,
    color: '#111827', 
    fontWeight: '400',
    marginTop: -2,
    fontFamily: 'Noteworthy', // ¡Nueva fuente aplicada!
  }
});