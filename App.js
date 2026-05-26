import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';

const suppressList = ['shadow*', 'pointerEvents', 'deprecated', 'Running application', 
  'Download the React DevTools', 'reactjs.org', 'Development-level warnings', 
  'Performance optimizations', 'Cannot record touch', 'Loaded schedules',
  'scheduleService.delete', 'Delete clicked'];

const isSuppressed = (args) => args.some(arg => {
  if (!arg) return false;
  const str = String(arg);
  return suppressList.some(s => str.includes(s));
});

const cache = {};
['log', 'info', 'warn', 'error', 'debug'].forEach(method => {
  cache[method] = console[method].bind(console);
});

const suppressConsole = () => {
  ['log', 'info', 'warn', 'error', 'debug'].forEach(method => {
    console[method] = (...args) => {
      if (!isSuppressed(args)) cache[method](...args);
    };
  });
};

suppressConsole();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <AppNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
