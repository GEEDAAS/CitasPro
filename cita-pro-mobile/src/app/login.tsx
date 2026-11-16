import { useState } from 'react';
import { Text, View, Image, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { styles } from '../styles/forms.styles';
import { AUTH_URL } from '../config/api';

export default function LoginScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  const manejarLogin = async () => {
    if (!correo.trim() || !password.trim()) {
      Alert.alert('Campos incompletos', 'Por favor ingresa tu correo y contraseña.');
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch(`${AUTH_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo: correo.trim(), password }),
      });

      const datos = await respuesta.json();

      if (respuesta.ok && datos.exito) {
        router.replace({
          pathname: '/home' as any,
          params: { id_usuario: datos.id_usuario, correo: correo.trim() },
        });
      } else {
        Alert.alert('Acceso denegado', datos.message || 'Credenciales incorrectas.');
      }
    } catch (error) {
      Alert.alert('Error de conexión', 'No se pudo conectar con el servidor. Verifica que tu celular y computadora estén en la misma red Wi-Fi.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <LinearGradient colors={['#B9E8FF', '#4A9DD4']} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
          </View>

          <Image 
            source={require('../../assets/images/CitasPro.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Bienvenido de nuevo</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Correo:</Text>
            <TextInput 
              style={styles.input} 
              placeholder="tu@correo.com" 
              keyboardType="email-address"
              autoCapitalize="none"
              value={correo}
              onChangeText={setCorreo}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contraseña:</Text>
            <View style={styles.passwordContainer}>
              <TextInput 
                style={styles.passwordInput} 
                placeholder="********" 
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.submitButton, cargando && { opacity: 0.7 }]} 
            onPress={manejarLogin}
            disabled={cargando}
          >
            <Text style={styles.submitButtonText}>
              {cargando ? 'Verificando...' : 'Ingresar'}
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}