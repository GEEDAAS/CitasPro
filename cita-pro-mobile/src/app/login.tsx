import React, { useState } from 'react'; // Importamos useState
import { Text, View, Image, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Link } from 'expo-router';
import { styles } from '../styles/forms.styles';

export default function LoginScreen() {
  const router = useRouter();
  // Estado para saber si mostramos la contraseña o no
  const [showPassword, setShowPassword] = useState(false);

  return (
    <LinearGradient colors={['#B9E8FF', '#4A9DD4']} style={styles.container}>
      {/* KeyboardAvoidingView empuja la pantalla hacia arriba en iOS */}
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
            />
          </View>

          {/* Nuevo contenedor de contraseña con ojito */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contraseña:</Text>
            <View style={styles.passwordContainer}>
              <TextInput 
                style={styles.passwordInput} 
                placeholder="********" 
                secureTextEntry={!showPassword} // Oculta si showPassword es false
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Link href={"/home" as any} asChild replace>
            <TouchableOpacity style={styles.submitButton}>
              <Text style={styles.submitButtonText}>Ingresar</Text>
            </TouchableOpacity>
          </Link>

        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}