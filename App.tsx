import './global.css';
import React, { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { observer } from 'mobx-react-lite';
import { RootStackParamList } from '@/navigation/types';
import { LockScreen } from '@/screens/LockScreen';
import { VaultScreen } from '@/screens/VaultScreen';
import { SecretFormScreen } from '@/screens/SecretFormScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { ToastBanner } from '@/components/ToastBanner';
import { vaultStore } from '@/stores/VaultStore';
import '@/theme/metrics';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootStack = observer(() => {
  const isDark = vaultStore.settings.darkThemeEnabled;

  return (
    <Stack.Navigator
      initialRouteName="Lock"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: isDark ? '#09090B' : '#F4F4F5' },
      }}
    >
      <Stack.Screen name="Lock" component={LockScreen} />
      <Stack.Screen name="Vault" component={VaultScreen} />
      <Stack.Screen name="SecretForm" component={SecretFormScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
});

const AppShell = observer(() => {
  const isDark = vaultStore.settings.darkThemeEnabled;

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      <RootStack />
    </NavigationContainer>
  );
});

export default function App() {
  useEffect(() => {
    const init = async () => {
      await vaultStore.hydrate();
      SplashScreen.hide();
    };
    init();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppShell />
        <ToastBanner />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}