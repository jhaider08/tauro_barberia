import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import {
  AdminDashboardScreen,
  AdminBarbersScreen,
  AdminScheduleScreen,
  AdminBookingsScreen
} from '../screens';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const handleLogout = () => {
    props.navigation.navigate('Dashboard');
    if (props.onLogout) {
      props.onLogout();
    }
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
      <View style={styles.drawerHeader}>
        <Text style={styles.logo}>TB</Text>
        <Text style={styles.title}>Tauros Barbería</Text>
        <Text style={styles.subtitle}>Administración</Text>
      </View>
      <DrawerItemList {...props} />
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
};

export const AdminDrawer = ({ onLogout }) => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} onLogout={onLogout} />}
      screenOptions={{
        headerShown: false,
        drawerActiveBackgroundColor: '#C8962A',
        drawerActiveTintColor: '#1A1A2E',
        drawerInactiveTintColor: '#FFF',
        drawerLabelStyle: { marginLeft: -20, fontSize: 16 },
        drawerStyle: { backgroundColor: '#252540' }
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={AdminDashboardScreen}
        options={{ drawerLabel: 'Inicio' }}
      />
      <Drawer.Screen
        name="AdminBarbers"
        component={AdminBarbersScreen}
        options={{ drawerLabel: 'Barberos' }}
      />
      <Drawer.Screen
        name="AdminSchedule"
        component={AdminScheduleScreen}
        options={{ drawerLabel: 'Horarios' }}
      />
      <Drawer.Screen
        name="AdminBookings"
        component={AdminBookingsScreen}
        options={{ drawerLabel: 'Citas' }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1
  },
  drawerHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#3A3A5A',
    marginBottom: 10
  },
  logo: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#C8962A'
  },
  title: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10
  },
  subtitle: {
    color: '#9E9E9E',
    fontSize: 12,
    marginTop: 4
  },
  logoutButton: {
    margin: 16,
    padding: 16,
    backgroundColor: '#E53935',
    borderRadius: 12,
    alignItems: 'center'
  },
  logoutText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16
  }
});