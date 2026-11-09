import React from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from '../styles/services.styles';

export default function ServicesScreen() {
  const router = useRouter();

  // Lista temporal de servicios (esto luego vendrá de tu base de datos NestJS)
  const availableServices = [
    { id: 1, name: 'Limpieza Dental', duration: '30 MIN', price: '$500' },
    { id: 2, name: 'Consulta General', duration: '45 MIN', price: '$800' },
    { id: 3, name: 'Corte de Pelo', duration: '60 MIN', price: '$150' },
    { id: 4, name: 'Corte de Barba', duration: '30 MIN', price: '$200' },
  ];

  return (
      // Fondo de la pantalla con un azul más elegante y profundo
      <LinearGradient colors={['#c4dbff', '#aac9fc']} style={styles.container}>
      <StatusBar style="dark" />

      {/* Encabezado con botón de regresar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>¿Qué Necesitas Hoy?</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
        {availableServices.map((service) => (
          <LinearGradient 
            key={service.id}
            colors={['#c4d8fa', '#80b0fd']} 
            style={styles.card}
            start={{ x: 0, y: 0 }} 
            end={{ x: 0, y: 1 }}
          >
            {/* Contenedor principal para las dos columnas */}
            <View style={styles.cardContentRow}>
              
              {/* Columna Izquierda: Nombre y Duración */}
              <View style={styles.leftColumn}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.serviceDuration}>{service.duration}</Text>
              </View>
              
              {/* Columna Derecha: Precio y Botón Seleccionar */}
              <View style={styles.rightColumn}>
                <Text style={styles.servicePrice}>{service.price}</Text>
                
                <TouchableOpacity 
                  style={styles.selectButtonContainer}
                  onPress={() => router.push({
                    pathname: '/schedule',
                    params: { serviceName: service.name, servicePrice: service.price }
                  })}
                >
                  <LinearGradient 
                    colors={['#4A9DD4', '#0056D2']} 
                    style={styles.selectButtonGradient}
                    start={{ x: 0, y: 0 }} 
                    end={{ x: 1, y: 0 }}
                  >
                    <Text style={styles.selectButtonText}>Seleccionar</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
              
            </View>
          </LinearGradient>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}