import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useBooking, useBarbers } from '../../hooks';

export const AdminDashboardScreen = () => {
  const navigation = useNavigation();
  const [stats, setStats] = useState({
    totalCitas: 0,
    citasHoy: 0,
    barberosActivos: 0
  });
  const { barbers } = useBarbers();
  const { getBookings } = useBooking();

  useEffect(() => {
    loadStats();
  }, [barbers]);

  const loadStats = async () => {
    try {
      const allBookings = await getBookings();
      const today = new Date().toISOString().split('T')[0];
      
      const barberosActivos = barbers.filter(b => b.activo).length;

      setStats({
        totalCitas: allBookings.length,
        citasHoy: allBookings.filter(b => b.fecha === today).length,
        barberosActivos
      });
    } catch (error) {
      console.error(error);
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <MaterialCommunityIcons name={icon} size={28} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  const MenuItem = ({ title, subtitle, icon, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <MaterialCommunityIcons name={icon} size={24} color="#D4AF37" style={styles.menuIcon} />
      <View style={styles.menuTextContainer}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color="#D4AF37" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLogoContainer}>
          <Image 
            source={require('../../assets/Logo.png')} 
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.headerTitle}>Panel de Administración</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.content}>
        <TouchableOpacity 
          style={styles.homeButton}
          onPress={() => {
            if (global.handleLogout) {
              global.handleLogout();
            }
          }}
        >
          <Text style={styles.homeButtonText}>← Volver al inicio</Text>
        </TouchableOpacity>

        <View style={styles.statsContainer}>
          <StatCard title="Citas Hoy" value={stats.citasHoy} icon="calendar-today" color="#4CAF50" />
          <StatCard title="Total Citas" value={stats.totalCitas} icon="clipboard-text-clock" color="#C8962A" />
          <StatCard title="Barberos" value={stats.barberosActivos} icon="content-cut" color="#2196F3" />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Gestión</Text>
          <MenuItem
            title="Barberos"
            subtitle="Administrar barberos"
            icon="account-multiple"
            onPress={() => navigation.navigate('AdminBarbers')}
          />
          <MenuItem
            title="Horarios"
            subtitle="Configurar horarios"
            icon="calendar-clock"
            onPress={() => navigation.navigate('AdminSchedule')}
          />
          <MenuItem
            title="Citas"
            subtitle="Ver todas las citas"
            icon="bookmark-multiple"
            onPress={() => navigation.navigate('AdminBookings')}
          />
        </View>
      </ScrollView>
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
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.2)'
  },
  headerLogoContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerLogo: {
    width: 60,
    height: 60
  },

  headerTitle: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
    letterSpacing: 0.5
  },
  headerRight: {
    width: 40
  },
  content: {
    flex: 1
  },
  homeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    margin: 16,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    gap: 8
  },
  homeButtonText: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    alignItems: 'center'
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  statTitle: {
    color: '#A0A0A5',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8
  },
  menuSection: {
    padding: 16
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center'
  },
  menuItem: {
    backgroundColor: '#1E1E24',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4
  },
  menuIcon: {
    marginRight: 14
  },
  menuTextContainer: {
    flex: 1
  },
  menuTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  menuSubtitle: {
    color: '#9E9E9E',
    fontSize: 12,
    marginTop: 3
  }
});