import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';

export const WebDatePicker = ({ value, onChange, minDate }) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date(value).getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date(value).getMonth());

  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);
    const firstDay = getFirstDayOfMonth(selectedYear, selectedMonth);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<View key={`empty-${i}`} style={styles.dayCell} />);
    }

    const currentDate = new Date();
    const minDateObj = minDate ? new Date(minDate) : new Date();
    minDateObj.setDate(minDateObj.getDate() - 30);

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(selectedYear, selectedMonth, day);
      const isPast = date < minDateObj;
      const isToday = date.toDateString() === currentDate.toDateString();
      const isSelected = date.toDateString() === new Date(value).toDateString();

      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.dayCell,
            isToday && styles.todayCell,
            isSelected && styles.selectedCell,
            isPast && styles.disabledCell
          ]}
          onPress={() => !isPast && handleSelectDate(day)}
          disabled={isPast}
        >
          <Text style={[
            styles.dayText,
            isSelected && styles.selectedText,
            isPast && styles.disabledText
          ]}>
            {day}
          </Text>
        </TouchableOpacity>
      );
    }

    return days;
  };

  const handleSelectDate = (day) => {
    const newDate = new Date(selectedYear, selectedMonth, day);
    onChange(newDate);
    setShowPicker(false);
  };

  const changeMonth = (delta) => {
    let newMonth = selectedMonth + delta;
    let newYear = selectedYear;
    if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    } else if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    }
    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
  };

  const formatDisplayDate = () => {
    const date = new Date(value);
    return date.toLocaleDateString('es-ES', {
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
        <Text style={styles.dateText}>{formatDisplayDate()}</Text>
        <Text style={styles.dateHint}>Toca para cambiar</Text>
      </TouchableOpacity>

      <Modal visible={showPicker} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => changeMonth(-1)}>
                <Text style={styles.navButton}>◀</Text>
              </TouchableOpacity>
              <Text style={styles.monthYear}>
                {months[selectedMonth]} {selectedYear}
              </Text>
              <TouchableOpacity onPress={() => changeMonth(1)}>
                <Text style={styles.navButton}>▶</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekDays}>
              {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
                <Text key={day} style={styles.weekDayText}>{day}</Text>
              ))}
            </View>

            <View style={styles.calendar}>
              {generateCalendarDays()}
            </View>

            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowPicker(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxWidth: 350,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  navButton: {
    color: '#D4AF37',
    fontSize: 24,
    padding: 8
  },
  monthYear: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold'
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8
  },
  weekDayText: {
    color: '#A0A0A5',
    fontSize: 12,
    width: 40,
    textAlign: 'center'
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start'
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8
  },
  todayCell: {
    borderWidth: 2,
    borderColor: '#D4AF37'
  },
  selectedCell: {
    backgroundColor: '#D4AF37'
  },
  disabledCell: {
    opacity: 0.3
  },
  dayText: {
    color: '#FFFFFF',
    fontSize: 14
  },
  selectedText: {
    color: '#121214',
    fontWeight: 'bold'
  },
  disabledText: {
    color: '#4B5563'
  },
  closeButton: {
    backgroundColor: '#D4AF37',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    elevation: 2,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2
  },
  closeButtonText: {
    color: '#121214',
    fontSize: 16,
    fontWeight: 'bold'
  }
});