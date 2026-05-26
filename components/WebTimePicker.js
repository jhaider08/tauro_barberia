import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';

export const WebTimePicker = ({ value, onChange, label }) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedHour, setSelectedHour] = useState(9);
  const [selectedMinute, setSelectedMinute] = useState(0);

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = [0, 15, 30, 45];

  const formatDisplayTime = () => {
    const date = new Date();
    date.setHours(selectedHour, selectedMinute);
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  };

  const handleConfirm = () => {
    const newDate = new Date();
    newDate.setHours(selectedHour, selectedMinute);
    onChange(newDate);
    setShowPicker(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity 
        style={styles.timeButton}
        onPress={() => setShowPicker(true)}
      >
        <Text style={styles.timeText}>{formatDisplayTime()}</Text>
      </TouchableOpacity>

      <Modal visible={showPicker} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Seleccionar hora</Text>
            
            <View style={styles.pickerRow}>
              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Hora</Text>
                <ScrollView style={styles.scrollList} nestedScrollEnabled>
                  {hours.map(h => (
                    <TouchableOpacity
                      key={h}
                      style={[
                        styles.pickerItem,
                        selectedHour === h && styles.selectedItem
                      ]}
                      onPress={() => setSelectedHour(h)}
                    >
                      <Text style={[
                        styles.pickerItemText,
                        selectedHour === h && styles.selectedItemText
                      ]}>
                        {h.toString().padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Minuto</Text>
                <ScrollView style={styles.scrollList} nestedScrollEnabled>
                  {minutes.map(m => (
                    <TouchableOpacity
                      key={m}
                      style={[
                        styles.pickerItem,
                        selectedMinute === m && styles.selectedItem
                      ]}
                      onPress={() => setSelectedMinute(m)}
                    >
                      <Text style={[
                        styles.pickerItemText,
                        selectedMinute === m && styles.selectedItemText
                      ]}>
                        {m.toString().padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowPicker(false)}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.confirmButton}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmText}>Aceptar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 8
  },
  timeButton: {
    backgroundColor: '#1A1A2E',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3A3A5A'
  },
  timeText: {
    color: '#FFF',
    fontSize: 18,
    textAlign: 'center'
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
    width: '80%',
    maxWidth: 300,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)'
  },
  modalTitle: {
    color: '#D4AF37',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 0.5
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  pickerColumn: {
    flex: 1,
    marginHorizontal: 8
  },
  pickerLabel: {
    color: '#A0A0A5',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8
  },
  scrollList: {
    height: 200,
    backgroundColor: '#121214',
    borderRadius: 8
  },
  pickerItem: {
    padding: 12,
    alignItems: 'center'
  },
  selectedItem: {
    backgroundColor: '#D4AF37'
  },
  pickerItemText: {
    color: '#FFFFFF',
    fontSize: 18
  },
  selectedItemText: {
    color: '#121214',
    fontWeight: 'bold'
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#26262B',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#374151'
  },
  cancelText: {
    color: '#FFFFFF',
    fontSize: 16
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#D4AF37',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2
  },
  confirmText: {
    color: '#121214',
    fontSize: 16,
    fontWeight: 'bold'
  }
});