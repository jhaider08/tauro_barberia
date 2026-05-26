import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export const SlotButton = ({ time, disponible, selected, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.slot,
        disponible ? styles.available : styles.occupied,
        selected && styles.selected
      ]}
      onPress={() => disponible && onPress(time)}
      disabled={!disponible}
      activeOpacity={0.7}
    >
      <Text style={[
        styles.timeText,
        !disponible && styles.occupiedText,
        selected && styles.selectedText
      ]}>
        {time}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  slot: {
    flex: 1,
    margin: 4,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2
  },
  available: {
    backgroundColor: '#1E1E24',
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.3)'
  },
  occupied: {
    backgroundColor: '#121214',
    borderWidth: 1,
    borderColor: '#26262B'
  },
  selected: {
    backgroundColor: '#D4AF37',
    borderWidth: 2,
    borderColor: '#E5A93C'
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600'
  },
  occupiedText: {
    color: '#4B5563'
  },
  selectedText: {
    color: '#121214',
    fontWeight: 'bold'
  }
});