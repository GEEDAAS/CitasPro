import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Modal } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from '../styles/confirmation.styles';
import { BOOKING_URL } from '../config/api';

export default function ConfirmationScreen() {
  const router = useRouter();
  const { id_usuario, correo, id_servicio, serviceName, servicePrice, serviceDuration, selectedDate, selectedTime } = useLocalSearchParams();

  const [especialistas, setEspecialistas] = useState<any[]>([]);
  const [especialistaSeleccionado, setEspecialistaSeleccionado] = useState<any>(null);
  const [cargandoEsp, setCargandoEsp] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [modalEspecialistasVisible, setModalEspecialistasVisible] = useState(false);

  const esHorarioTarde = (hora12: string) => {
    if (!hora12) return false;
    return hora12.toUpperCase().includes('PM');
  };

  useEffect(() => {
    const cargarEspecialistasFiltrados = async () => {
      try {
        const res = await fetch(`${BOOKING_URL}/especialistas`);
        if (res.ok) {
          const data = await res.json();
          const citaEsTarde = esHorarioTarde(selectedTime as string);

          const disponiblesPorTurno = data.filter((esp: any) => {
            const turno = (esp.horario_laboral?.turno || '').toLowerCase();
            if (turno.includes('completo')) return true;
            if (citaEsTarde) return turno.includes('tarde');
            return turno.includes('mañana') || turno.includes('manana');
          });

          setEspecialistas(disponiblesPorTurno);
          setEspecialistaSeleccionado(disponiblesPorTurno.length > 0 ? disponiblesPorTurno[0] : null);
        }
      } catch (error) {
        console.error('Error al cargar especialistas:', error);
      } finally {
        setCargandoEsp(false);
      }
    };

    cargarEspecialistasFiltrados();
  }, [selectedTime]);

  const convertirHora24 = (hora12: string, minutosExtra: number = 0) => {
    const [tiempo, periodo] = hora12.split(' ');
    let [horas, minutos] = tiempo.split(':').map(Number);

    if (periodo === 'PM' && horas !== 12) horas += 12;
    if (periodo === 'AM' && horas === 12) horas = 0;

    const totalMinutos = horas * 60 + minutos + minutosExtra;
    const hFinal = Math.floor(totalMinutos / 60) % 24;
    const mFinal = totalMinutos % 60;

    return `${String(hFinal).padStart(2, '0')}:${String(mFinal).padStart(2, '0')}:00`;
  };

  const confirmarCitaReal = async () => {
    if (!especialistaSeleccionado) {
      Alert.alert(
        'Sin especialista disponible',
        `No hay especialistas registrados para el turno de la ${esHorarioTarde(selectedTime as string) ? 'tarde' : 'mañana'}. Regresa y elige otro horario.`
      );
      return;
    }

    setGuardando(true);
    try {
      const duracion = Number(serviceDuration) || 30;
      const hora_inicio = convertirHora24(selectedTime as string, 0);
      const hora_fin = convertirHora24(selectedTime as string, duracion);

      const resCita = await fetch(`${BOOKING_URL}/citas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id_cliente: id_usuario || '00000000-0000-0000-0000-000000000000',
          correo_cliente: correo || 'cliente@citapro.com',
          id_especialista: especialistaSeleccionado.id_especialista,
          id_servicio,
          fecha_cita: selectedDate,
          hora_inicio,
          hora_fin,
        }),
      });

      const datosCita = await resCita.json();

      if (resCita.ok) {
        Alert.alert('¡Cita confirmada!', `Tu reservación con ${especialistaSeleccionado.nombre} ha sido guardada.`);
        router.replace({
          pathname: '/home' as any,
          params: { id_usuario, correo, newAppointment: Date.now().toString() },
        });
      } else {
        Alert.alert('Horario no disponible', datosCita.message || 'Ese especialista ya está ocupado en ese horario.');
      }
    } catch (error) {
      Alert.alert('Error de conexión', 'No se pudo comunicar con el servidor de citas.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <LinearGradient colors={['#c4dbff', '#aac9fc']} style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Confirmar Cita</Text>
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        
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

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Servicio:</Text>
            <Text style={styles.detailValue}>{serviceName as string}</Text>
          </View>

          <View style={[styles.detailRow, styles.detailRowAligned]}>
            <Text style={styles.detailLabel}>Especialista:</Text>
            {cargandoEsp ? (
              <ActivityIndicator size="small" color="#0056D2" />
            ) : especialistaSeleccionado ? (
              <View style={styles.specialistContainer}>
                <Text style={styles.detailValue}>{especialistaSeleccionado.nombre}</Text>
                <Text style={styles.specialistShift}>
                  Turno: {especialistaSeleccionado.horario_laboral?.turno}
                </Text>
                {especialistas.length > 1 && (
                  <TouchableOpacity 
                    onPress={() => setModalEspecialistasVisible(true)}
                    style={styles.changeSpecialistButton}
                  >
                    <Text style={styles.changeSpecialistText}>Cambiar especialista ▾</Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              <Text style={[styles.detailValue, styles.unavailableText]}>
                Sin personal en este turno
              </Text>
            )}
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

        <TouchableOpacity 
          style={[styles.confirmButtonContainer, (guardando || !especialistaSeleccionado) && { opacity: 0.5 }]}
          onPress={confirmarCitaReal}
          disabled={guardando || !especialistaSeleccionado}
        >
          <LinearGradient 
            colors={['#4A9DD4', '#0056D2']} 
            style={styles.confirmButtonGradient}
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.confirmButtonText}>
              {guardando ? 'Agendando...' : 'Confirmar Cita'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>

      <Modal
        visible={modalEspecialistasVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalEspecialistasVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Especialistas Disponibles</Text>

            {especialistas.map((esp) => {
              const esActual = especialistaSeleccionado?.id_especialista === esp.id_especialista;
              return (
                <TouchableOpacity
                  key={esp.id_especialista}
                  onPress={() => {
                    setEspecialistaSeleccionado(esp);
                    setModalEspecialistasVisible(false);
                  }}
                  style={[styles.specialistOption, esActual && styles.specialistOptionSelected]}
                >
                  <View>
                    <Text style={styles.specialistOptionName}>{esp.nombre}</Text>
                    <Text style={styles.specialistOptionShift}>
                      Turno: {esp.horario_laboral?.turno || 'General'}
                    </Text>
                  </View>
                  {esActual && <Text style={styles.selectedCheckMark}>✓</Text>}
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              onPress={() => setModalEspecialistasVisible(false)}
              style={styles.modalCancelButton}
            >
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </LinearGradient>
  );
}