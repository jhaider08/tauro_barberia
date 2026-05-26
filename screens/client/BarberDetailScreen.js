import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, Platform, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Header } from '../../components';
import { WebDatePicker } from '../../components/WebDatePicker';

export const BarberDetailScreen = ({ route, navigation }) => {
  const { barber } = route.params;
  const [date, setDate] = useState(new Date());

  const formatDate = (dateObj) => {
    return dateObj.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleContinue = () => {
    navigation.navigate('TimeSlot', {
      barber,
      fecha: date.toISOString().split('T')[0]
    });
  };

  const isWeb = Platform.OS === 'web';
  const minDate = new Date();
  minDate.setDate(minDate.getDate() - 30);

  return (
    <SafeAreaView style={styles.container}>
      <Header title={barber.nombre} showBack />
      <View style={styles.content}>
        <View style={styles.profileSection}>
          {barber.foto_url ? (
            <Image source={{ uri: barber.foto_url }} style={styles.image} />
          ) : (
            <View style={styles.placeholderImage}>
              <Text style={styles.placeholderText}>
                {barber.nombre?.charAt(0) || '?'}
              </Text>
            </View>
          )}
          <Text style={styles.name}>{barber.nombre}</Text>
          <Text style={styles.specialty}>{barber.especialidad || 'Barbero profesional'}</Text>
        </View>

        <View style={styles.dateSection}>
          <Text style={styles.sectionTitle}>Selecciona fecha</Text>
          
          {isWeb ? (
            <WebDatePicker 
              value={date} 
              onChange={setDate}
              minDate={minDate}
            />
          ) : (
            <NativeDatePicker 
              date={date} 
              setDate={setDate} 
              minDate={minDate} 
            />
          )}
        </View>

        <TouchableOpacity style={styles.continueButton} onPress={handleContinue} activeOpacity={0.8}>
          <Text style={styles.continueButtonText}>Ver horarios disponibles</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const NativeDatePicker = ({ date, setDate, minDate }) => {
  const [showPicker, setShowPicker] = useState(false);

  const handleDateChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const formatDate = (dateObj) => {
    return dateObj.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <View>
      <TouchableOpacity 
        style={styles.dateButton}
        onPress={() => setShowPicker(true)}
      >
        <Text style={styles.dateText}>{formatDate(date)}</Text>
        <Text style={styles.dateHint}>Toca para cambiar</Text>
      </TouchableOpacity>
      
      {showPicker && (
        <View style={styles.pickerContainer}>
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateChange}
            minimumDate={minDate}
            textColor="#FFF"
          />
          {Platform.OS === 'ios' && (
            <TouchableOpacity 
              style={styles.doneButton}
              onPress={() => setShowPicker(false)}
            >
              <Text style={styles.doneButtonText}>Listo</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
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
  profileSection: {
    alignItems: 'center',
    marginBottom: 32
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#D4AF37'
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1E1E24',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#D4AF37'
  },
  placeholderText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#D4AF37'
  },
  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16
  },
  specialty: {
    color: '#D4AF37',
    fontSize: 16,
    marginTop: 8
  },
  dateSection: {
    marginBottom: 24
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12
  },
  dateButton: {
    backgroundColor: '#1E1E24',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)'
  },
  dateText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  dateHint: {
    color: '#D4AF37',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4
  },
  pickerContainer: {
    backgroundColor: '#1E1E24',
    borderRadius: 12,
    padding: 8,
    marginTop: 8
  },
  doneButton: {
    backgroundColor: '#C8962A',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8
  },
  doneButtonText: {
    color: '#1A1A2E',
    fontSize: 16,
    fontWeight: 'bold'
  },
  continueButton: {
    backgroundColor: '#D4AF37',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    elevation: 6,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8
  },
  continueButtonText: {
    color: '#121214',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 1
  }
});