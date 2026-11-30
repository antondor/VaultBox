import './global.css';
import React, { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FlashMessage from 'react-native-flash-message';
import { observer } from 'mobx-react-lite';
import { RootStackParamList } from '@/navigation/types';
import { LockScreen } from '@/screens/LockScreen';
import { VaultScreen } from '@/screens/VaultScreen';
import { SecretFormScreen } from '@/screens/SecretFormScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { vaultStore } from '@/stores/VaultStore';
import { ToastBanner } from '@/components/ToastBanner';
import '@/theme/metrics';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = observer(() => {
  return (
    <Stack.Navigator
      initialRouteName="Lock"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#09090B' },
      }}
    >
      <Stack.Screen name="Lock" component={LockScreen} />
      <Stack.Screen name="Vault" component={VaultScreen} />
      <Stack.Screen name="SecretForm" component={SecretFormScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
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
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <NavigationContainer theme={DarkTheme}>
          <RootNavigator />
        </NavigationContainer>
        <ToastBanner />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}