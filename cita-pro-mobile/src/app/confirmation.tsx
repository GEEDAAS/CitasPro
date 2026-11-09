import React from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from '../styles/confirmation.styles';

export default function ConfirmationScreen() {
  const router = useRouter();
  const { serviceName, servicePrice, selectedDate, selectedTime } = useLocalSearchParams();

  return (
    <LinearGradient colors={['#c4dbff', '#aac9fc']} style={styles.container}>
      <StatusBar style="dark" />

      {/* Encabezado con título desplazado hacia abajo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Confirmar Cita</Text>
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        
        {/* Tarjeta de Resumen con Degradado */}
        <LinearGradient 
          colors={['#c4d8fa', '#80b0fd']} 
          style={styles.summaryCard}
          start={{ x: 0, y: 0 }} 
          end={{ x: 0, y: 1 }}
        >
          <View style={styles.successIconContainer}>
            <Text style={styles.successCheck}>✓</Text>
          </View>

          <Text style={styles.summaryTitle}>Estás a punto de agendar tu cita</Text>

          {/* Estos datos serán dinámicos cuando conectemos el Backend */}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Servicio:</Text>
            <Text style={styles.detailValue}>{serviceName as string}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Fecha:</Text>
            <Text style={styles.detailValue}>{selectedDate as string}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Hora:</Text>
            <Text style={styles.detailValue}>{selectedTime as string}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Total a pagar:</Text>
            <Text style={styles.detailValue}>{servicePrice as string}</Text>
          </View>
        </LinearGradient>

        {/* Botón Final de Confirmación */}
        <TouchableOpacity 
          style={styles.confirmButtonContainer}
          onPress={() => {
            alert('¡Cita confirmada con éxito!');
            // Regresamos al Home enviando los datos de la cita nueva como JSON
            router.replace({
              pathname: '/home',
              params: { newAppointment: JSON.stringify({ service: serviceName, date: selectedDate, time: selectedTime }) }
            });
          }}
        >
          <LinearGradient 
            colors={['#4A9DD4', '#0056D2']} 
            style={styles.confirmButtonGradient}
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.confirmButtonText}>Confirmar Cita</Text>
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}