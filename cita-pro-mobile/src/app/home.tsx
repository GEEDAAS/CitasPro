import { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from '../styles/home.styles';
import { BOOKING_URL } from '../config/api';

export default function HomeScreen() {
  const router = useRouter();
  const { id_usuario, correo, newAppointment } = useLocalSearchParams();

  const [appointments, setAppointments] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  const formatearFecha = (fechaTexto: string) => {
    if (!fechaTexto || fechaTexto.includes(' de ')) return fechaTexto;
    try {
      const partes = fechaTexto.split('-');
      if (partes.length === 3) {
        const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        const dia = parseInt(partes[2], 10);
        const mes = meses[parseInt(partes[1], 10) - 1];
        return `${dia} de ${mes}`;
      }
    } catch (e) {}
    return fechaTexto;
  };

  const formatearHora = (hora24: string) => {
    if (!hora24 || hora24.includes('M')) return hora24;
    try {
      const [h, m] = hora24.split(':');
      let horas = parseInt(h, 10);
      const ampm = horas >= 12 ? 'PM' : 'AM';
      horas = horas % 12 || 12;
      return `${String(horas).padStart(2, '0')}:${m} ${ampm}`;
    } catch (e) {
      return hora24;
    }
  };

  useEffect(() => {
    const cargarCitasReales = async () => {
      try {
        const respuesta = await fetch(`${BOOKING_URL}/citas`);
        if (respuesta.ok) {
          const todasLasCitas = await respuesta.json();
          
          const misCitas = id_usuario 
            ? todasLasCitas.filter((c: any) => c.id_cliente === id_usuario)
            : todasLasCitas;

          const formateadas = misCitas.map((cita: any) => ({
            id: cita.id_cita,
            service: cita.servicio?.nombre || 'Servicio',
            date: formatearFecha(cita.fecha_cita),
            time: formatearHora(cita.hora_inicio),
            status: cita.estado || 'Confirmada',
          }));

          setAppointments(formateadas);
        }
      } catch (error) {
        console.error('Error al cargar citas reales:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarCitasReales();
  }, [id_usuario, newAppointment]);

  return (
    <LinearGradient colors={['#c4dbff', '#aac9fc']} style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.greeting}>Hola, Gerardo</Text>
        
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
        {cargando ? (
          <ActivityIndicator size="large" color="#0056D2" style={{ marginTop: 40 }} />
        ) : appointments.length === 0 ? (
          <Text style={{ textAlign: 'center', color: '#374151', marginTop: 40, fontSize: 16 }}>
            Aún no tienes citas agendadas. Toca el botón + para reservar.
          </Text>
        ) : (
          appointments.map((appointment) => (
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
          ))
        )}
      </ScrollView>

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => router.push({ pathname: '/services' as any, params: { id_usuario, correo } })}
      >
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