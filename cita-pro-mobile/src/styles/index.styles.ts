import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topContainer: {
    flex: 1,
    // Cambiamos de 'center' a 'flex-end' y le damos un padding para empujar el contenido hacia arriba
    justifyContent: 'flex-end', 
    alignItems: 'center',
    width: '100%',
    paddingBottom: 20, 
  },
  logo: {
    width: 400,
    height: 300,
    marginBottom: -40,
  },
  subtitle: {
    fontSize: 18,
    color: '#6B7280', 
    fontWeight: '600',
    fontStyle: 'italic',
  },
  bottomContainer: {
    flex: 1, // Le damos flex: 1 para que ocupe la mitad inferior
    width: '100%',
    paddingHorizontal: 40,
    // Ajustamos el espaciado superior para acercarlo al texto
    paddingTop: 10, 
    justifyContent: 'flex-start', // Alineamos los botones hacia arriba
    gap: 15,
  },
  primaryButton: {
    backgroundColor: '#0056D2', 
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#0056D2',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#0056D2',
    fontSize: 16,
    fontWeight: 'bold',
  },
});