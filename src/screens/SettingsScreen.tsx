import React, { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { observer } from 'mobx-react-lite';
import { Button, Card } from '@/components/ui';
import { Title } from '@/components/Title';
import { ConfirmModal } from '@/components/ConfirmModal';
import { toast } from '@/components/ToastBanner';
import { metricsStyles } from '@/theme/metrics';
import { useVaultTheme } from '@/theme/useVaultTheme';
import { vaultStore } from '@/stores/VaultStore';
import { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export const SettingsScreen = observer(({ navigation }: Props) => {
  const theme = useVaultTheme();
  const [isResetModalVisible, setIsResetModalVisible] = useState(false);

  const confirmReset = async () => {
    setIsResetModalVisible(false);
    await vaultStore.resetAll();
    toast.show('All keys deleted');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Lock' }],
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.screenBg }}>
      <View className="flex-1 justify-between py-4" style={metricsStyles.screenPadding}>
        <View className="gap-4">
          <View className="mb-1 flex-row items-center justify-between">
            <Title
              text="Settings"
              colors={theme.titleGradient}
              style={{ fontSize: 24 }}
            />
            <Button
              label="Back"
              variant="outline"
              className="h-10 px-3"
              onPress={() => navigation.goBack()}
            />
          </View>

          <Card
            style={[
              metricsStyles.cardRadius,
              {
                backgroundColor: theme.surfaceBg,
                borderColor: theme.borderColor,
              },
            ]}
            className="gap-4"
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-3">
                <Text
                  style={{
                    fontFamily: 'Inter_18pt-SemiBold',
                    color: theme.textPrimary,
                  }}
                  className="text-sm"
                >
                  Biometric Unlock
                </Text>
                <Text
                  style={{
                    fontFamily: 'Inter_18pt-Regular',
                    color: theme.textSecondary,
                  }}
                  className="mt-0.5 text-xs"
                >
                  Stored in AsyncStorage
                </Text>
              </View>
              <Switch
                value={vaultStore.settings.biometricsEnabled}
                onValueChange={() => vaultStore.toggleBiometrics()}
                trackColor={{
                  false: theme.switchTrackFalse,
                  true: theme.switchTrackTrue,
                }}
                thumbColor={theme.switchThumb}
              />
            </View>

            <View
              style={{ backgroundColor: theme.dividerColor }}
              className="h-px"
            />

            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-3">
                <Text
                  style={{
                    fontFamily: 'Inter_18pt-SemiBold',
                    color: theme.textPrimary,
                  }}
                  className="text-sm"
                >
                  Dark Theme
                </Text>
                <Text
                  style={{
                    fontFamily: 'Inter_18pt-Regular',
                    color: theme.textSecondary,
                  }}
                  className="mt-0.5 text-xs"
                >
                  Stored in AsyncStorage
                </Text>
              </View>
              <Switch
                value={vaultStore.settings.darkThemeEnabled}
                onValueChange={() => vaultStore.toggleTheme()}
                trackColor={{
                  false: theme.switchTrackFalse,
                  true: theme.switchTrackTrue,
                }}
                thumbColor={theme.switchThumb}
              />
            </View>
          </Card>

          <Card
            style={[
              metricsStyles.cardRadius,
              {
                backgroundColor: theme.surfaceBg,
                borderColor: theme.borderColor,
              },
            ]}
            className="gap-3"
          >
            <Text
              style={{
                fontFamily: 'Inter_18pt-SemiBold',
                color: theme.textPrimary,
              }}
              className="text-sm"
            >
              Storage Inspector
            </Text>

            <View>
              <Text
                style={{
                  fontFamily: 'Inter_18pt-Medium',
                  color: theme.textPrimary,
                }}
                className="text-xs"
              >
                EncryptedStorage (Secrets)
              </Text>
              <Text
                style={{
                  fontFamily: 'Inter_18pt-Regular',
                  color: theme.textSecondary,
                }}
                className="mt-0.5 text-xs"
              >
                Stored secrets count: {vaultStore.secrets.length}. Backed by Android Keystore and iOS Keychain.
              </Text>
            </View>

            <View
              style={{ backgroundColor: theme.dividerColor }}
              className="h-px"
            />

            <View>
              <Text
                style={{
                  fontFamily: 'Inter_18pt-Medium',
                  color: theme.textPrimary,
                }}
                className="text-xs"
              >
                AsyncStorage (Preferences)
              </Text>
              <Text
                style={{
                  fontFamily: 'Inter_18pt-Regular',
                  color: theme.textSecondary,
                }}
                className="mt-0.5 text-xs"
              >
                Current flags: biometrics = {String(vaultStore.settings.biometricsEnabled)}, darkTheme = {String(vaultStore.settings.darkThemeEnabled)}. Intended for non-sensitive UI preferences.
              </Text>
            </View>
          </Card>
        </View>

        <Button
          label="Reset All Data"
          variant="destructive"
          onPress={() => setIsResetModalVisible(true)}
        />
      </View>

      <ConfirmModal
        visible={isResetModalVisible}
        title="Reset All Data"
        description="Are you sure you want to delete all stored keys and settings?"
        confirmLabel="Delete All"
        cancelLabel="Cancel"
        destructive
        onConfirm={confirmReset}
        onCancel={() => setIsResetModalVisible(false)}
      />
    </SafeAreaView>
  );
});