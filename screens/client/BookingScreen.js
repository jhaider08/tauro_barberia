import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useBooking } from '../../hooks';
import { Header, CustomButton, SuccessModal } from '../../components';

export const BookingScreen = ({ route, navigation }) => {
  const { barber, fecha, horaInicio } = route.params;
  const { createBooking } = useBooking();
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [showModal, setShowModal] = useState(false);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleConfirm = () => {
    if (!nombre.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu nombre');
      return;
    }

    const horaFin = `${parseInt(horaInicio.split(':')[0]) + 1}:${horaInicio.split(':')[1]}`;
    
    setShowModal(true);
  };

  const handleAccept = async () => {
    const horaFin = `${parseInt(horaInicio.split(':')[0]) + 1}:${horaInicio.split(':')[1]}`;
    
    try {
      await createBooking({
        barbero_id: barber.id,
        fecha,
        hora_inicio: horaInicio,
        hora_fin: horaFin,
        cliente_nombre: nombre.trim(),
        cliente_contacto: telefono.trim()
      });
    } catch (e) {
      console.log('Error guardando:', e);
    }
    
    setShowModal(false);
    navigation.reset({
      index: 0,
      routes: [
        { name: 'Home' },
        { 
          name: 'Confirmation', 
          params: { 
            barber, 
            fecha, 
            horaInicio, 
            horaFin,
            booking: { id: Date.now() }
          } 
        }
      ]
    });
  };

  const handleCancel = () => {
    setShowModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Confirmar Cita" showBack />
      <View style={styles.content}>
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Resumen</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.label}>Barbero:</Text>
            <Text style={styles.value}>{barber.nombre}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.label}>Fecha:</Text>
            <Text style={styles.value}>{formatDate(fecha)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.label}>Hora:</Text>
            <Text style={styles.value}>{horaInicio}</Text>
          </View>
        </View>

        <View style={styles.form}>
          <Text style={styles.formTitle}>Datos del cliente</Text>
          
          <Text style={styles.inputLabel}>Nombre *</Text>
          <TextInput
            style={styles.input}
            placeholder="Tu nombre completo"
            placeholderTextColor="#666"
            value={nombre}
            onChangeText={setNombre}
            autoCapitalize="words"
          />

          <Text style={styles.inputLabel}>Teléfono</Text>
          <TextInput
            style={styles.input}
            placeholder="Tu número de teléfono"
            placeholderTextColor="#666"
            value={telefono}
            onChangeText={(text) => setTelefono(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            maxLength={10}
          />
        </View>

        <CustomButton 
          title="Confirmar Cita" 
          onPress={handleConfirm}
        />

        <SuccessModal
          visible={showModal}
          title="¡Cita Agendada!"
          message={`Tu cita con ${barber.nombre} ha sido confirmada para el ${formatDate(fecha)} a las ${horaInicio}.`}
          onAccept={handleAccept}
          onCancel={handleCancel}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214'
  },
  content: {
    flex: 1,
    padding: 16
  },
  summary: {
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 3
  },
  summaryTitle: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    letterSpacing: 0.5
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  label: {
    color: '#A0A0A5',
    fontSize: 14
  },
  value: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600'
  },
  form: {
    marginBottom: 24
  },
  formTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16
  },
  inputLabel: {
    color: '#A0A0A5',
    fontSize: 14,
    marginBottom: 8,
    marginTop: 12
  },
  input: {
    backgroundColor: '#1E1E24',
    borderRadius: 12,
    padding: 16,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#26262B'
  }
});