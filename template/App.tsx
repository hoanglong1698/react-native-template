import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import React, { useEffect } from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { ModalProvider } from 'react-native-modalfy';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemesVariant } from './src/constants';
import AppNavigation from './src/navigation/AppNavigation';
import { modalStack } from './src/navigation/modal/modal-stack';
import { queryClient } from './src/services/query-client';
import { useAppPreferences, useAuthStore } from './src/stores';

function App() {
  const [fontsLoaded] = useFonts({
    'Inter-Light': require('./src/assets/fonts/Inter-Light.ttf'),
    'Inter-Regular': require('./src/assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('./src/assets/fonts/Inter-Medium.ttf'),
    'Inter-SemiBold': require('./src/assets/fonts/Inter-SemiBold.ttf'),
    'Inter-Bold': require('./src/assets/fonts/Inter-Bold.ttf'),
    'Inter-Italic': require('./src/assets/fonts/Inter-Italic.ttf'),
  });

  const theme = useAppPreferences(state => state.theme);
  const initializeAuth = useAuthStore(state => state.initializeAuth);
  const isDark = theme === ThemesVariant.DARK;

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  if (!fontsLoaded && Platform.OS === 'web') {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={styles.root}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <SafeAreaProvider>
          <KeyboardProvider>
            <BottomSheetModalProvider>
              <ModalProvider stack={modalStack}>
                <AppNavigation />
              </ModalProvider>
            </BottomSheetModalProvider>
          </KeyboardProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default App;
