import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  HomeScreen,
  ServicesScreen,
  BarberDetailScreen,
  TimeSlotScreen,
  BookingScreen,
  ConfirmationScreen,
  AdminLoginScreen
} from '../screens';

const Stack = createStackNavigator();

export const ClientStack = ({ onAdminPress }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#1A1A2E' }
      }}
    >
      <Stack.Screen name="Home">
        {() => <HomeScreen onAdminPress={onAdminPress} />}
      </Stack.Screen>
      <Stack.Screen name="Services" component={ServicesScreen} />
      <Stack.Screen name="BarberDetail" component={BarberDetailScreen} />
      <Stack.Screen name="TimeSlot" component={TimeSlotScreen} />
      <Stack.Screen name="Booking" component={BookingScreen} />
      <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
      <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
    </Stack.Navigator>
  );
};

export { ClientStack as default };