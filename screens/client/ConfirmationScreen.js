import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Header, CustomButton } from '../../components';

export const ConfirmationScreen = ({ route, navigation }) => {
  const { barber, fecha, horaInicio, horaFin, booking } = route.params;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Cita Confirmada" />
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.checkIcon}>✓</Text>
        </View>

        <Text style={styles.title}>¡Excelente!</Text>
        <Text style={styles.subtitle}>Tu cita ha sido confirmada</Text>

        <View style={styles.card}>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Barbero</Text>
            <Text style={styles.cardValue}>{barber.nombre}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Fecha</Text>
            <Text style={styles.cardValue}>{formatDate(fecha)}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Hora</Text>
            <Text style={styles.cardValue}>{horaInicio} - {horaFin}</Text>
          </View>
          {booking?.cliente_nombre && (
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Cliente</Text>
              <Text style={styles.cardValue}>{booking.cliente_nombre}</Text>
            </View>
          )}
        </View>

        <Text style={styles.note}>
          Por favor arrives 5 minutos antes de tu cita
        </Text>

        <CustomButton 
          title="Volver al inicio" 
          onPress={() => navigation.navigate('Home')}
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
    padding: 16,
    justifyContent: 'center'
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4ADE80',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 24,
    elevation: 5,
    shadowColor: '#4ADE80',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6
  },
  checkIcon: {
    color: '#121214',
    fontSize: 40,
    fontWeight: 'bold'
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8
  },
  subtitle: {
    color: '#A0A0A5',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32
  },
  card: {
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 3
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#26262B'
  },
  cardLabel: {
    color: '#A0A0A5',
    fontSize: 14
  },
  cardValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600'
  },
  note: {
    color: '#D4AF37',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    fontStyle: 'italic'
  }
});