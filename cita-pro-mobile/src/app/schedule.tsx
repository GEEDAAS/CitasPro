import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar } from 'react-native-calendars'; // ¡NUEVA IMPORTACIÓN!
import { styles } from '../styles/schedule.styles';

export default function ScheduleScreen() {
  const router = useRouter();
  const { serviceName, servicePrice } = useLocalSearchParams(); // Recibimos los datos
  
  // Estado para la fecha (calendario) y la hora seleccionada
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const availableTimes = [
    '09:00 AM', '10:00 AM', '11:30 AM', 
    '01:00 PM', '02:30 PM', '04:00 PM',
    '05:00 PM', '06:30 PM', '07:00 PM'
  ];

  return (
    <LinearGradient colors={['#c4dbff', '#aac9fc']} style={styles.container}>
      <StatusBar style="dark" />

      {/* Encabezado con botón de regresar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        
        {/* Usamos el nuevo contenedor para centrar */}
        <View style={styles.headerTitleContainer}>
          <Text style={styles.title}>Selecciona Fecha y Hora</Text>
          <Text style={{ fontFamily: 'Noteworthy', fontSize: 16, color: '#374151', marginTop: 5, textAlign: 'center' }}>
            Servicio: {serviceName as string}
          </Text>
        </View>
        
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.sectionTitle}>Fecha</Text>
        
        {/* --- CALENDARIO INTERACTIVO REAL --- */}
        <LinearGradient 
          colors={['#c4d8fa', '#80b0fd']} 
          style={styles.calendarCard}
        >
          <Calendar
            onDayPress={(day: any) => {
              setSelectedDate(day.dateString);
              setSelectedTime(null);
            }}
            markedDates={{
              [selectedDate]: { selected: true, disableTouchEvent: true, selectedColor: '#4A9DD4' }
            }}
            theme={{
              // Hacemos el fondo del calendario transparente para que se vea el degradado
              backgroundColor: 'transparent',
              calendarBackground: 'transparent',
              
              textSectionTitleColor: '#111827',
              selectedDayBackgroundColor: '#4A9DD4',
              selectedDayTextColor: '#ffffff',
              todayTextColor: '#0056D2',
              dayTextColor: '#111827',
              textDisabledColor: '#d9e1e8',
              dotColor: '#0056D2',
              selectedDotColor: '#ffffff',
              arrowColor: '#111827',
              disabledArrowColor: '#d9e1e8',
              monthTextColor: '#111827',
              indicatorColor: '#0056D2',
              textDayFontFamily: 'Noteworthy',
              textMonthFontFamily: 'Noteworthy',
              textDayHeaderFontFamily: 'Noteworthy',
              textDayFontWeight: '300',
              textMonthFontWeight: 'bold',
              textDayHeaderFontWeight: '300',
              textDayFontSize: 16,
              textMonthFontSize: 16,
              textDayHeaderFontSize: 14
            }}
          />
        </LinearGradient>
        {/* --------------------------------- */}

        <Text style={styles.sectionTitle}>Horarios Disponibles</Text>
        
        {/* Solo mostramos horas si ya seleccionó un día */}
        {selectedDate ? (
          <View style={styles.timeGrid}>
            {availableTimes.map((time, index) => {
              const isSelected = selectedTime === time;
              
              return (
                <TouchableOpacity 
                  key={index} 
                  style={styles.timeButtonContainer}
                  onPress={() => setSelectedTime(time)}
                >
                  <LinearGradient 
                    colors={isSelected ? ['#4A9DD4', '#0056D2'] : ['#c4d8fa', '#80b0fd']} 
                    style={styles.timeButtonGradient}
                  >
                    <Text style={[
                      styles.timeButtonText, 
                      { color: isSelected ? '#FFFFFF' : '#111827' }
                    ]}>
                      {time}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <Text style={{fontFamily: 'Noteworthy', color: '#111827', opacity: 0.6}}>
            Por favor, selecciona una fecha primero.
          </Text>
        )}

        {/* Botón Continuar */}
        <TouchableOpacity 
          style={[styles.nextButtonContainer, { opacity: selectedTime ? 1 : 0.5 }]}
          disabled={!selectedTime}
          onPress={() => router.push({
            pathname: '/confirmation',
            params: { serviceName, servicePrice, selectedDate, selectedTime }
          })}
        >
          <LinearGradient 
            colors={['#4A9DD4', '#0056D2']} 
            style={styles.nextButtonGradient}
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.nextButtonText}>Continuar</Text>
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}