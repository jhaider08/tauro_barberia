import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, Alert, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useBooking, useBarbers } from '../../hooks';
import { Header, LoadingSpinner } from '../../components';

const ESTADOS = ['todas', 'confirmada', 'completada', 'cancelada'];

export const AdminBookingsScreen = () => {
  const navigation = useNavigation();
  const { getBookings, cancelBooking, completeBooking, loading } = useBooking();
  const { barbers } = useBarbers();
  const [bookings, setBookings] = useState([]);
  const [filterEstado, setFilterEstado] = useState('todas');
  const [filterBarbero, setFilterBarbero] = useState('todos');

  useEffect(() => {
    loadBookings();
  }, [filterEstado, filterBarbero]);

  const loadBookings = async () => {
    try {
      const filters = {};
      if (filterEstado !== 'todas') filters.estado = filterEstado;
      if (filterBarbero !== 'todos') filters.barberoId = parseInt(filterBarbero);
      
      const data = await getBookings(filters);
      setBookings(data);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short'
    });
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'confirmada': return '#4CAF50';
      case 'completada': return '#2196F3';
      case 'cancelada': return '#E53935';
      default: return '#9E9E9E';
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      if (newStatus === 'cancelada') {
        await cancelBooking(bookingId);
      } else if (newStatus === 'completada') {
        await completeBooking(bookingId);
      }
      loadBookings();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const getBarberName = (barberoId) => {
    const barber = barbers.find(b => b.id === barberoId);
    return barber?.nombre || 'Barbero';
  };

  const renderBooking = ({ item }) => (
    <View style={styles.bookingItem}>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingDate}>{formatDate(item.fecha)}</Text>
        <View style={[styles.estadoBadge, { backgroundColor: getEstadoColor(item.estado) }]}>
          <Text style={styles.estadoText}>{item.estado}</Text>
        </View>
      </View>
      <View style={styles.bookingInfo}>
        <Text style={styles.clientName}>{item.cliente_nombre}</Text>
        <Text style={styles.bookingTime}>{item.hora_inicio} - {item.hora_fin}</Text>
        <Text style={styles.barberName}>
          {getBarberName(item.barbero_id)}
        </Text>
        {item.cliente_contacto && (
          <Text style={styles.contact}>{item.cliente_contacto}</Text>
        )}
      </View>
      <View style={styles.bookingActions}>
        {item.estado === 'confirmada' && (
          <>
            <TouchableOpacity
              style={[styles.actionBtn, styles.completeBtn]}
              onPress={() => handleStatusChange(item.id, 'completada')}
            >
              <Text style={styles.actionBtnText}>✓ Completar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.cancelBtn]}
              onPress={() => handleStatusChange(item.id, 'cancelada')}
            >
              <Text style={styles.actionBtnText}>✕ Cancelar</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );

  const renderFilters = () => (
    <View style={styles.filters}>
      <Text style={styles.filterLabel}>Estado:</Text>
      <View style={styles.filterRow}>
        {ESTADOS.map(estado => (
          <TouchableOpacity
            key={estado}
            style={[styles.filterChip, filterEstado === estado && styles.filterChipActive]}
            onPress={() => setFilterEstado(estado)}
          >
            <Text style={[styles.filterChipText, filterEstado === estado && styles.filterChipTextActive]}>
              {estado.charAt(0).toUpperCase() + estado.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.filterLabel}>Barbero:</Text>
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterChip, filterBarbero === 'todos' && styles.filterChipActive]}
          onPress={() => setFilterBarbero('todos')}
        >
          <Text style={[styles.filterChipText, filterBarbero === 'todos' && styles.filterChipTextActive]}>
            Todos
          </Text>
        </TouchableOpacity>
        {barbers.map(barber => (
          <TouchableOpacity
            key={barber.id}
            style={[styles.filterChip, filterBarbero === barber.id.toString() && styles.filterChipActive]}
            onPress={() => setFilterBarbero(barber.id.toString())}
          >
            <Text style={[styles.filterChipText, filterBarbero === barber.id.toString() && styles.filterChipTextActive]}>
              {barber.nombre}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Citas" showBack />
      {renderFilters()}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={bookings}
          renderItem={renderBooking}
          keyExtractor={item => item.id?.toString() || Math.random().toString()}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No hay citas</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E'
  },
  filters: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3A3A5A'
  },
  filterLabel: {
    color: '#9E9E9E',
    fontSize: 12,
    marginBottom: 8,
    marginTop: 8
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  filterChip: {
    backgroundColor: '#252540',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  filterChipActive: {
    backgroundColor: '#C8962A'
  },
  filterChipText: {
    color: '#9E9E9E',
    fontSize: 12
  },
  filterChipTextActive: {
    color: '#1A1A2E',
    fontWeight: 'bold'
  },
  list: {
    padding: 16
  },
  bookingItem: {
    backgroundColor: '#252540',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  bookingDate: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  estadoBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },
  estadoText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  bookingInfo: {
    marginBottom: 12
  },
  clientName: {
    color: '#C8962A',
    fontSize: 18,
    fontWeight: 'bold'
  },
  bookingTime: {
    color: '#FFF',
    fontSize: 14,
    marginTop: 4
  },
  barberName: {
    color: '#9E9E9E',
    fontSize: 12,
    marginTop: 4
  },
  contact: {
    color: '#9E9E9E',
    fontSize: 12,
    marginTop: 2
  },
  bookingActions: {
    flexDirection: 'row',
    gap: 8
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center'
  },
  completeBtn: {
    backgroundColor: '#4CAF50'
  },
  cancelBtn: {
    backgroundColor: '#E53935'
  },
  actionBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold'
  },
  empty: {
    padding: 40,
    alignItems: 'center'
  },
  emptyText: {
    color: '#9E9E9E',
    fontSize: 16
  }
});