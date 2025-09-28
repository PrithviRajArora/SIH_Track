import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';

import { AuthProvider } from './src/contexts/AuthContext';
import { ThemeProvider } from './src/contexts/ThemeContext';
import AppNavigator from './src/navigation/AppNavigator';
import { railwayTheme } from './src/config/theme';

export default function App() {
  return (
    <PaperProvider theme={railwayTheme}>
      <ThemeProvider>
        <AuthProvider>
          <NavigationContainer>
            <View style={styles.container}>
              <StatusBar style="light" backgroundColor="#1E3C72" />
              <AppNavigator />
            </View>
          </NavigationContainer>
        </AuthProvider>
      </ThemeProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
});
