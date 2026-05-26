import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { useSlots } from '../../hooks';
import { SlotButton, LoadingSpinner, Header, CustomButton } from '../../components';

export const TimeSlotScreen = ({ route, navigation }) => {
  const { barber, fecha } = route.params;
  const { slots, loading } = useSlots(barber.id, fecha);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const formatDate = (dateStr) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  };

  const handleSlotSelect = (time) => {
    setSelectedSlot(time);
  };

  const handleContinue = () => {
    if (!selectedSlot) return;
    navigation.navigate('Booking', {
      barber,
      fecha,
      horaInicio: selectedSlot
    });
  };

  const renderSlot = ({ item }) => (
    <SlotButton
      time={item.time}
      disponible={item.disponible}
      selected={selectedSlot === item.time}
      onPress={handleSlotSelect}
    />
  );

  if (loading) {
    return <LoadingSpinner message="Cargando horarios..." />;
  }

  const availableCount = slots.filter(s => s.disponible).length;

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Horarios" showBack />
      <View style={styles.content}>
        <Text style={styles.dateText}>{formatDate(fecha)}</Text>
        <Text style={styles.availableText}>
          {availableCount} horarios disponibles
        </Text>

        {slots.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              No hay horarios disponibles para esta fecha
            </Text>
          </View>
        ) : (
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.legendText}>Disponible</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: '#3A3A5A' }]} />
              <Text style={styles.legendText}>Ocupado</Text>
            </View>
          </View>
        )}

        <FlatList
          data={slots}
          renderItem={renderSlot}
          keyExtractor={(item, index) => index.toString()}
          numColumns={3}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />

        <CustomButton 
          title="Continuar" 
          onPress={handleContinue}
          disabled={!selectedSlot}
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
  dateText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  availableText: {
    color: '#4ADE80',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 16
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 24
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  legendColor: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 8
  },
  legendText: {
    color: '#A0A0A5',
    fontSize: 12
  },
  grid: {
    paddingBottom: 16
  },
  row: {
    justifyContent: 'flex-start'
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40
  },
  emptyText: {
    color: '#A0A0A5',
    fontSize: 16,
    textAlign: 'center'
  }
});