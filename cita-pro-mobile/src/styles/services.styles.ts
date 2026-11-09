import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    // Cambiamos de 'center' a 'flex-start' para que la flecha se quede pegada arriba
    alignItems: 'flex-start', 
    paddingHorizontal: 20,
    marginTop: 80, 
    marginBottom: 20,
  },
  backButton: {
    padding: 10,
    marginRight: 10,
  },
  backArrow: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Noteworthy',
    textTransform: 'uppercase',
    // ¡NUEVO! Empuja solo el título hacia abajo, separándolo de la altura de la flecha
    paddingTop: 50, 
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#c4d8fa', 
    borderRadius: 16,
    paddingVertical: 20, 
    marginBottom: 15, 
    marginHorizontal: 5, 
    
    // --- EFECTO 3D LIMPIO (SOMBRA AZUL) ---
    shadowColor: "#0056D2", // Sombra azul en lugar de negra
    shadowOffset: { width: 0, height: 4 }, // Menos profundidad
    shadowOpacity: 0.15, // Más transparente
    shadowRadius: 6,
    elevation: 5, // Elevación moderada en Android
    // -------------------------------------
  },
  cardContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 35, // Empuja el contenido hacia el centro
  },
  leftColumn: {
    alignItems: 'center', // Alinea los textos a la izquierda
    justifyContent: 'center',
    gap: 10, // Espacio entre el nombre y la duración
  },
  rightColumn: {
    alignItems: 'center', // Centra el precio sobre el botón
    justifyContent: 'center',
    gap: 10, // Espacio entre el precio y el botón
  },
  serviceName: {
    fontSize: 16, // ¡Aumentamos de 14 a 16!
    fontWeight: 'bold', // ¡Texto en negrita!
    color: '#111827',
    textTransform: 'uppercase',
    fontFamily: 'Noteworthy',
  },
  serviceDuration: {
    fontSize: 14, // ¡Aumentamos de 12 a 14!
    fontWeight: 'bold', // ¡Texto en negrita!
    color: '#111827',
    textTransform: 'uppercase',
    fontFamily: 'Noteworthy',
  },
  servicePrice: {
    fontSize: 16, // ¡Aumentamos de 14 a 16!
    fontWeight: 'bold', // ¡Texto en negrita!
    color: '#111827',
    fontFamily: 'Noteworthy',
  },
  selectButtonContainer: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  selectButtonGradient: {
    paddingVertical: 6, 
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectButtonText: {
    color: '#FFFFFF',
    fontSize: 13, 
    textTransform: 'uppercase',
    fontFamily: 'Noteworthy',
  }
});