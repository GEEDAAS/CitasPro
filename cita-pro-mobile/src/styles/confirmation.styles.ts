import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start', // Permite el desnivel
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
    color: '#111827',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Noteworthy',
    textTransform: 'uppercase',
    paddingTop: 50,
    // --- NUEVO: Centrado perfecto ---
    textAlign: 'center', 
    flex: 1, // Toma todo el espacio
    marginRight: 35, // Compensa el espacio que roba el botón de atrás
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  // La tarjeta ya no lleva backgroundColor porque usaremos LinearGradient
  summaryCard: {
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    shadowColor: "#0056D2",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 40, // Espacio antes del botón
  },
  successIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  successCheck: {
    fontSize: 30,
    color: '#0056D2',
    fontWeight: 'bold',
  },
  summaryTitle: {
    fontSize: 18,
    color: '#374151',
    fontFamily: 'Noteworthy',
    textAlign: 'center',
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 15,
  },
  detailLabel: {
    fontSize: 16,
    color: '#374151',
    fontFamily: 'Noteworthy',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    fontFamily: 'Noteworthy',
  },
  confirmButtonContainer: {
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: "#0056D2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  confirmButtonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontFamily: 'Noteworthy',
  }
});