import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, Alert, TouchableOpacity, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useBarbers } from '../../hooks';
import { scheduleService } from '../../services/database';
import { Header, LoadingSpinner, CustomButton } from '../../components';
import { WebTimePicker } from '../../components/WebTimePicker';

const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export const AdminScheduleScreen = () => {
  const navigation = useNavigation();
  const { barbers, loading: loadingBarbers } = useBarbers();
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingDay, setEditingDay] = useState(null);
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());

  useEffect(() => {
    if (selectedBarber) {
      loadSchedules();
    }
  }, [selectedBarber]);

  const loadSchedules = async () => {
    try {
      setLoading(true);
      const data = await scheduleService.getByBarber(selectedBarber.id);
      setSchedules(data || []);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const openEditDay = (dayIndex) => {
    const existingSchedule = schedules.find(s => s.dia_semana === dayIndex);
    if (existingSchedule) {
      const [startH, startM] = existingSchedule.hora_inicio.split(':').map(Number);
      const [endH, endM] = existingSchedule.hora_fin.split(':').map(Number);
      setStartTime(new Date(2024, 0, 1, startH, startM));
      setEndTime(new Date(2024, 0, 1, endH, endM));
    } else {
      setStartTime(new Date(2024, 0, 1, 9, 0));
      setEndTime(new Date(2024, 0, 1, 18, 0));
    }
    setEditingDay(dayIndex);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const handleSaveSchedule = async () => {
    if (!selectedBarber) return;

    try {
      const existingSchedule = schedules.find(s => s.dia_semana === editingDay);
      const scheduleData = {
        barbero_id: selectedBarber.id,
        dia_semana: editingDay,
        hora_inicio: formatTime(startTime),
        hora_fin: formatTime(endTime),
        duracion_slot: 60
      };

      if (existingSchedule) {
        await scheduleService.update(existingSchedule.id, scheduleData);
      } else {
        await scheduleService.create(scheduleData);
      }

      setEditingDay(null);
      loadSchedules();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDeleteSchedule = (schedule) => {
    Alert.alert(
      'Eliminar horario',
      `¿Eliminar el horario del ${DAYS[schedule.dia_semana]}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              await scheduleService.delete(schedule.id);
              Alert.alert('Horario eliminado correctamente');
              loadSchedules();
            } catch (error) {
              Alert.alert('Error', error.message);
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  if (loadingBarbers) {
    return <LoadingSpinner />;
  }

  const renderDay = ({ item: dayIndex }) => {
    const schedule = schedules.find(s => s.dia_semana === dayIndex);
    return (
      <View style={styles.dayItem}>
        <View style={styles.dayInfo}>
          <Text style={styles.dayName}>{DAYS[dayIndex]}</Text>
          {schedule ? (
            <Text style={styles.daySchedule}>
              {schedule.hora_inicio} - {schedule.hora_fin}
            </Text>
          ) : (
            <Text style={styles.dayNoSchedule}>Sin horario</Text>
          )}
        </View>
        <View style={styles.dayActions}>
          <TouchableOpacity style={styles.editButton} onPress={() => openEditDay(dayIndex)}>
            <Text style={styles.editText}>✏️</Text>
          </TouchableOpacity>
          {schedule && schedule.id && (
            <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteSchedule(schedule)}>
              <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Horarios" showBack />
      <View style={styles.content}>
        {!selectedBarber ? (
          <View style={styles.selectBarber}>
            <Text style={styles.sectionTitle}>Selecciona un barbero</Text>
            <FlatList
              data={barbers}
              keyExtractor={item => item.id?.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.barberOption}
                  onPress={() => setSelectedBarber(item)}
                >
                  <Text style={styles.barberOptionText}>{item.nombre}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        ) : (
          <View style={styles.scheduleList}>
            <View style={styles.barberHeader}>
              <Text style={styles.barberName}>{selectedBarber.nombre}</Text>
              <TouchableOpacity onPress={() => setSelectedBarber(null)}>
                <Text style={styles.changeText}>Cambiar</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={[0, 1, 2, 3, 4, 5, 6]}
              keyExtractor={item => item.toString()}
              renderItem={renderDay}
            />
          </View>
        )}

        {editingDay !== null && (
          <View style={styles.timePickerModal}>
            <Text style={styles.modalTitle}>{DAYS[editingDay]}</Text>
            {Platform.OS === 'web' ? (
              <>
                <WebTimePicker label="Hora de inicio" value={startTime} onChange={setStartTime} />
                <WebTimePicker label="Hora de fin" value={endTime} onChange={setEndTime} />
              </>
            ) : (
              <>
                <View style={styles.timeRow}>
                  <Text style={styles.timeLabel}>Inicio:</Text>
                  <DateTimePicker
                    value={startTime}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={(e, time) => time && setStartTime(time)}
                    textColor="#FFF"
                  />
                </View>
                <View style={styles.timeRow}>
                  <Text style={styles.timeLabel}>Fin:</Text>
                  <DateTimePicker
                    value={endTime}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={(e, time) => time && setEndTime(time)}
                    textColor="#FFF"
                  />
                </View>
              </>
            )}
            <View style={styles.modalButtons}>
              <CustomButton title="Cancelar" variant="secondary" onPress={() => setEditingDay(null)} />
              <CustomButton title="Guardar" onPress={handleSaveSchedule} />
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E'
  },
  content: {
    flex: 1,
    padding: 16
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16
  },
  selectBarber: {
    flex: 1
  },
  barberOption: {
    backgroundColor: '#252540',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12
  },
  barberOptionText: {
    color: '#FFF',
    fontSize: 16
  },
  scheduleList: {
    flex: 1
  },
  barberHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  barberName: {
    color: '#C8962A',
    fontSize: 20,
    fontWeight: 'bold'
  },
  changeText: {
    color: '#2196F3',
    fontSize: 14
  },
  dayItem: {
    backgroundColor: '#252540',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  dayInfo: {
    flex: 1
  },
  dayName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  daySchedule: {
    color: '#4CAF50',
    fontSize: 14,
    marginTop: 4
  },
  dayNoSchedule: {
    color: '#9E9E9E',
    fontSize: 14,
    marginTop: 4
  },
  dayActions: {
    flexDirection: 'row',
    gap: 12
  },
  editButton: {
    padding: 8
  },
  editText: {
    fontSize: 18
  },
  deleteButton: {
    padding: 8
  },
  deleteText: {
    fontSize: 18
  },
  timePickerModal: {
    backgroundColor: '#252540',
    borderRadius: 16,
    padding: 20,
    marginTop: 20
  },
  modalTitle: {
    color: '#C8962A',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16
  },
  timeLabel: {
    color: '#FFF',
    fontSize: 16,
    width: 60
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12
  }
});