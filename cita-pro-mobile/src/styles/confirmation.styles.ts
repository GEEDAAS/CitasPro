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
  },
  // --- NUEVOS ESTILOS PARA EL SELECTOR Y MODAL DE ESPECIALISTAS ---
  detailRowAligned: {
    alignItems: 'center',
  },
  specialistContainer: {
    alignItems: 'flex-end',
  },
  specialistShift: {
    fontFamily: 'Noteworthy',
    fontSize: 12,
    color: '#374151',
  },
  changeSpecialistButton: {
    marginTop: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  changeSpecialistText: {
    fontFamily: 'Noteworthy',
    fontSize: 13,
    color: '#0056D2',
    fontWeight: 'bold',
  },
  unavailableText: {
    color: '#DC2626',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalTitle: {
    fontFamily: 'Noteworthy',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 15,
  },
  specialistOption: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#F3F4F6',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  specialistOptionSelected: {
    backgroundColor: '#DBEAFE',
    borderWidth: 1.5,
    borderColor: '#0056D2',
  },
  specialistOptionName: {
    fontFamily: 'Noteworthy',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  specialistOptionShift: {
    fontFamily: 'Noteworthy',
    fontSize: 13,
    color: '#4B5563',
  },
  selectedCheckMark: {
    color: '#0056D2',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalCancelButton: {
    marginTop: 8,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  modalCancelText: {
    fontFamily: 'Noteworthy',
    fontSize: 15,
    fontWeight: 'bold',
    color: '#374151',
  },
});