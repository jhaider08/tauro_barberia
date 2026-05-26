import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export const BarberCard = ({ barber, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        {barber.foto_url ? (
          <Image source={{ uri: barber.foto_url }} style={styles.image} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>
              {barber.nombre?.charAt(0) || '?'}
            </Text>
          </View>
        )}
        <View style={[
          styles.statusDot,
          barber.activo ? styles.activeDot : styles.inactiveDot
        ]} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{barber.nombre}</Text>
        <Text style={styles.specialty}>{barber.especialidad || 'Barbero'}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.6)',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4
  },
  imageContainer: {
    position: 'relative'
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#D4AF37'
  },
  placeholderImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#121214',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#D4AF37'
  },
  placeholderText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D4AF37'
  },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#1E1E24'
  },
  activeDot: {
    backgroundColor: '#4ADE80'
  },
  inactiveDot: {
    backgroundColor: '#6B7280'
  },
  info: {
    marginLeft: 16,
    flex: 1
  },
  name: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold'
  },
  specialty: {
    color: '#A0A0A5',
    fontSize: 14,
    marginTop: 4
  }
});