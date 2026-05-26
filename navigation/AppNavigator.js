import React, { useState, useEffect } from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ClientStack } from './ClientStack';
import { AdminDrawer } from './AdminDrawer';
import { AdminLoginScreen } from '../screens';
import { LoadingSpinner } from '../components';

const MainNavigator = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const session = await AsyncStorage.getItem('adminSession');
      if (session === 'true') {
        setIsAdmin(true);
      }
    } catch (error) {
      console.log('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    setShowLogin(false);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('adminSession');
    setIsAdmin(false);
    global.handleLogout = null;
  };

  global.handleLogout = handleLogout;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (showLogin) {
    return (
      <AdminLoginScreen 
        navigation={{
          goBack: () => setShowLogin(false),
        }}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  if (isAdmin) {
    return <AdminDrawer onLogout={handleLogout} />;
  }

  return <ClientStack onAdminPress={() => setShowLogin(true)} />;
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <MainNavigator />
    </NavigationContainer>
  );
};

export default AppNavigator;