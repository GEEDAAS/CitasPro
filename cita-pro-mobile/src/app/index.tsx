import { StatusBar } from 'expo-status-bar';
import { Text, View, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router'; // ¡NUEVO: Importamos Link!
import { styles } from '../styles/index.styles';

export default function IndexScreen() {
  return (
    <LinearGradient colors={['#B9E8FF', '#4A9DD4']} style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.topContainer}>
        <Image 
          source={require('../../assets/images/CitasPro.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.subtitle}>Gestiona tus citas al instante</Text>
      </View>

      <View style={styles.bottomContainer}>
        {/* Usamos Link con la propiedad asChild para envolver nuestro botón */}
        <Link href="/login" asChild>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>INICIAR SESIÓN</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/register" asChild>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>CREAR CUENTA</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </LinearGradient>
  );
}