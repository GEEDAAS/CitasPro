import React, { useState } from 'react';
import { Text, View, Image, TouchableOpacity, TextInput, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { styles } from '../styles/forms.styles';

export default function RegisterScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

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
            <TextInput style={styles.input} placeholder="Ej. Gerardo Guerrero" />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Teléfono:</Text>
            <TextInput style={styles.input} placeholder="10 dígitos" keyboardType="phone-pad" />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Correo:</Text>
            <TextInput style={styles.input} placeholder="tu@correo.com" keyboardType="email-address" autoCapitalize="none" />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contraseña:</Text>
            <View style={styles.passwordContainer}>
              <TextInput 
                style={styles.passwordInput} 
                placeholder="********" 
                secureTextEntry={!showPassword} 
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.submitButton} 
            onPress={() => {
              Alert.alert(
                "¡Cuenta Creada!", 
                "Tu cuenta ha sido creada exitosamente. Por favor, inicia sesión con tus credenciales.",
                [{ text: "OK", onPress: () => router.replace('/login') }]
              );
            }}
          >
            <Text style={styles.submitButtonText}>Registrarse</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}