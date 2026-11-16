import { useState } from 'react';
import { Text, View, Image, TouchableOpacity, TextInput, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { styles } from '../styles/forms.styles';
import { AUTH_URL } from '../config/api';

export default function RegisterScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  const manejarRegistro = async () => {
    if (!nombre.trim() || !telefono.trim() || !correo.trim() || !password.trim()) {
      Alert.alert('Campos incompletos', 'Por favor llena todos los datos para crear tu cuenta.');
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch(`${AUTH_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          correo: correo.trim(),
          password,
          rol: 'CLIENTE',
        }),
      });

      const datos = await respuesta.json();

      if (respuesta.ok && (datos.exito || datos.id_usuario)) {
        Alert.alert(
          '¡Cuenta Creada!',
          'Tu cuenta ha sido creada exitosamente. Ahora inicia sesión con tus credenciales.',
          [{ text: 'OK', onPress: () => router.replace('/login' as any) }]
        );
      } else {
        Alert.alert('Error al registrar', datos.message || 'No se pudo crear la cuenta. Verifica si el correo ya existe.');
      }
    } catch (error) {
      Alert.alert('Error de conexión', 'No se pudo conectar con el servidor. Verifica tu conexión Wi-Fi.');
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
          <Text style={styles.title}>Crea tu cuenta</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nombre Completo:</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ej. Gerardo Guerrero" 
              value={nombre}
              onChangeText={setNombre}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Teléfono:</Text>
            <TextInput 
              style={styles.input} 
              placeholder="10 dígitos" 
              keyboardType="phone-pad" 
              value={telefono}
              onChangeText={setTelefono}
            />
          </View>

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
            onPress={manejarRegistro}
            disabled={cargando}
          >
            <Text style={styles.submitButtonText}>
              {cargando ? 'Registrando...' : 'Registrarse'}
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}