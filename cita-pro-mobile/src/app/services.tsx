import { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from '../styles/services.styles';
import { BOOKING_URL } from '../config/api';

export default function ServicesScreen() {
  const router = useRouter();
  const { id_usuario, correo } = useLocalSearchParams();

  const [availableServices, setAvailableServices] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarServiciosReales = async () => {
      try {
        const respuesta = await fetch(`${BOOKING_URL}/servicios`);
        if (respuesta.ok) {
          const data = await respuesta.json();
          setAvailableServices(data);
        }
      } catch (error) {
        console.error('Error al cargar servicios:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarServiciosReales();
  }, []);

  return (
    <LinearGradient colors={['#c4dbff', '#aac9fc']} style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>¿Qué Necesitas Hoy?</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
        {cargando ? (
          <ActivityIndicator size="large" color="#0056D2" style={{ marginTop: 40 }} />
        ) : availableServices.length === 0 ? (
          <Text style={{ textAlign: 'center', color: '#374151', marginTop: 40, fontSize: 16 }}>
            No hay servicios disponibles por el momento.
          </Text>
        ) : (
          availableServices.map((service) => (
            <LinearGradient 
              key={service.id_servicio}
              colors={['#c4d8fa', '#80b0fd']} 
              style={styles.card}
              start={{ x: 0, y: 0 }} 
              end={{ x: 0, y: 1 }}
            >
              <View style={styles.cardContentRow}>
                
                <View style={styles.leftColumn}>
                  <Text style={styles.serviceName}>{service.nombre}</Text>
                  <Text style={styles.serviceDuration}>{service.duracion_minutos} MIN</Text>
                </View>
                
                <View style={styles.rightColumn}>
                  <Text style={styles.servicePrice}>${service.precio}</Text>
                  
                  <TouchableOpacity 
                    style={styles.selectButtonContainer}
                    onPress={() => router.push({
                      pathname: '/schedule' as any,
                      params: { 
                        id_usuario,
                        correo,
                        id_servicio: service.id_servicio,
                        serviceName: service.nombre, 
                        servicePrice: `$${service.precio}`,
                        serviceDuration: service.duracion_minutos
                      }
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
          ))
        )}
      </ScrollView>
    </LinearGradient>
  );
}