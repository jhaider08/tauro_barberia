import React from 'react';
import { View, FlatList, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useBarbers } from '../../hooks';
import { BarberCard, LoadingSpinner, Header } from '../../components';

export const HomeScreen = ({ onAdminPress }) => {
  const navigation = useNavigation();
  const { barbers, loading, error } = useBarbers();

  const renderBarber = ({ item }) => (
    <BarberCard 
      barber={item} 
      onPress={() => navigation.navigate('BarberDetail', { barber: item })}
    />
  );

  const handleAdminPress = () => {
    if (onAdminPress) {
      onAdminPress();
    } else {
      navigation.navigate('AdminLogin');
    }
  };

  if (loading) {
    return <LoadingSpinner message="Cargando barberos..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/Logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>Tauros Barbería</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={styles.servicesButton}
            onPress={() => navigation.navigate('Services')}
          >
            <Text style={styles.servicesText}>Servicios</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.adminButton}
            onPress={handleAdminPress}
          >
            <Text style={styles.adminText}>Admin</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.content}>
        <Image 
          source={require('../../assets/Logo.png')} 
          style={styles.watermark}
          resizeMode="contain"
        />
        <Text style={styles.subtitle}>Selecciona tu barbero</Text>
        {error && (
          <Text style={styles.error}>{error}</Text>
        )}
        {barbers.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No hay barberos disponibles</Text>
          </View>
        ) : (
          <FlatList
            data={barbers.filter(b => b.activo)}
            renderItem={renderBarber}
            keyExtractor={item => item.id?.toString() || Math.random().toString()}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214'
  },
  header: {
    backgroundColor: '#1A1A1E',
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.2)'
  },
  logoContainer: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1E',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.4)',
    elevation: 4,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6
  },
  logo: {
    width: 42,
    height: 42
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    textAlign: 'center',
    flex: 1,
    ...Platform.select({
      web: {
        color: '#1A1A1E',
        WebkitTextStroke: '0.6px rgba(212, 175, 55, 0.65)'
      },
      default: {
        color: '#D4AF37'
      }
    })
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8
  },
  servicesButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  servicesText: {
    color: '#D4AF37',
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5
  },
  adminButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D4AF37'
  },
  adminText: {
    color: '#D4AF37',
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5
  },
  watermark: {
    position: 'absolute',
    width: 220,
    height: 220,
    opacity: 0.12,
    alignSelf: 'center',
    top: '25%'
  },
  content: {
    flex: 1,
    paddingTop: 16
  },
  subtitle: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginBottom: 16
  },
  list: {
    paddingBottom: 20
  },
  error: {
    color: '#EF4444',
    textAlign: 'center',
    margin: 16
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyText: {
    color: '#A0A0A5',
    fontSize: 16
  }
});