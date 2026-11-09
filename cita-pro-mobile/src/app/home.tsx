import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from '../styles/home.styles';

export default function HomeScreen() {
  const router = useRouter();
  const { newAppointment } = useLocalSearchParams();

  // --- NUEVAS FUNCIONES INTELIGENTES ---
  
  // 1. Convierte "2026-11-10" en "10 de Noviembre"
  const formatearFecha = (fechaTexto: string) => {
    // Si ya viene formateada, la dejamos igual
    if (fechaTexto.includes(' de ')) return fechaTexto;
    
    try {
      const partes = fechaTexto.split('-'); // Divide "2026-11-10" en ["2026", "11", "10"]
      if (partes.length === 3) {
        const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        const dia = parseInt(partes[2], 10);
        const mes = meses[parseInt(partes[1], 10) - 1]; // -1 porque los arreglos empiezan en 0
        return `${dia} de ${mes}`;
      }
    } catch(e) {}
    
    return fechaTexto; // Si algo falla, devuelve lo que llegó
  };

  // 2. Decide el status dependiendo de qué tan lejos esté la cita
  const calcularStatus = (fechaTexto: string) => {
    // Para simplificar, diremos que cualquier cita nueva es "Cita Programada"
    // a menos que contenga la palabra "Hoy" (lógica que harás después con fechas reales)
    return "Cita Programada";
  };

  // ------------------------------------

  // Estado para la lista de citas (inicia con las de prueba)
  const [appointments, setAppointments] = useState([
    { id: 1, service: 'Limpieza Dental', date: '15 de Octubre', time: '10:00 AM', status: 'Próxima Cita' },
    { id: 2, service: 'Blanqueamiento', date: '22 de Octubre', time: '04:00 PM', status: 'Cita Programada' }
  ]);

  // Efecto para escuchar si llega una nueva cita desde la confirmación
  useEffect(() => {
    if (newAppointment) {
      try {
        const parsed = JSON.parse(newAppointment as string);
        
        // Aquí usamos nuestras nuevas funciones antes de guardar
        setAppointments(prev => [
          { 
            id: Date.now(), 
            service: parsed.service, 
            date: formatearFecha(parsed.date), // Transformamos la fecha aquí
            time: parsed.time, 
            status: 'Nueva Cita' // O puedes usar calcularStatus(parsed.date)
          },
          ...prev
        ]);
      } catch (e) { console.log(e) }
    }
  }, [newAppointment]);

  return (
    // Fondo de la pantalla
    <LinearGradient colors={['#c4dbff', '#aac9fc']} style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.greeting}>Hola, Gerardo</Text>
        
        {/* Botón de Cerrar Sesión */}
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.logoutButtonContainer}>
          <LinearGradient 
            colors={['#FF5B63', '#5E0002']} 
            style={styles.logoutGradient}
            start={{ x: 0, y: 0 }} 
            end={{ x: 0, y: 1 }}
          >
            <Text style={styles.logoutText}>Cerrar Sesión</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.cardsContainer} showsVerticalScrollIndicator={false}>
        
        {/* Lista Dinámica de Citas */}
        {appointments.map((appointment) => (
          <LinearGradient 
            key={appointment.id}
            colors={['#c4d8fa', '#80b0fd']}
            style={styles.card}
            start={{ x: 0, y: 0 }} 
            end={{ x: 0, y: 1 }}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardSubtitle}>{appointment.status}</Text>
              <Text style={styles.cardTime}>{appointment.time}</Text>
            </View>
            
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{appointment.service} - {appointment.date}</Text>
            </View>
          </LinearGradient>
        ))}

      </ScrollView>

      {/* Botón Flotante (FAB) actualizado con Link a services */}
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/services')}>
        <LinearGradient 
          colors={['#B9E8FF', '#4A9DD4']} 
          style={styles.fabGradient}
          start={{ x: 0, y: 0 }} 
          end={{ x: 0, y: 1 }}
        >
          <Text style={styles.fabText}>+</Text>
        </LinearGradient>
      </TouchableOpacity>
      
    </LinearGradient>
  );
}