import React, { useCallback, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { observer } from 'mobx-react-lite';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LockIcon from '@/assets/icons/lock.svg';
import { Button, Card } from '@/components/ui';
import { toast } from '@/components/ToastBanner';
import { metricsStyles } from '@/theme/metrics';
import { useVaultTheme } from '@/theme/useVaultTheme';
import { vaultStore } from '@/stores/VaultStore';
import { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Lock'>;

const rnBiometrics = new ReactNativeBiometrics();

export const LockScreen = observer(({ navigation }: Props) => {
  const insets = useSafeAreaInsets();
  const theme = useVaultTheme();
  const [biometryAvailable, setBiometryAvailable] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const unlockAndEnter = useCallback(() => {
    vaultStore.setUnlocked(true);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Vault' }],
    });
  }, [navigation]);

  const handlePrimaryUnlock = useCallback(async () => {
    if (!vaultStore.settings.biometricsEnabled) {
      unlockAndEnter();
      return;
    }

    setIsAuthenticating(true);
    try {
      const { available } = await rnBiometrics.isSensorAvailable();
      if (!available) {
        setBiometryAvailable(false);
        toast.show('Biometrics unavailable, use fallback');
        return;
      }

      setBiometryAvailable(true);
      const result = await rnBiometrics.simplePrompt({
        promptMessage: 'Authenticate to unlock VaultBox',
        cancelButtonText: 'Cancel',
      });

      if (result.success) {
        unlockAndEnter();
      } else {
        toast.show('Authentication cancelled');
      }
    } catch {
      toast.show('Biometric error, use fallback');
    } finally {
      setIsAuthenticating(false);
    }
  }, [unlockAndEnter]);

  useEffect(() => {
    if (!vaultStore.isLoading && vaultStore.settings.biometricsEnabled) {
      handlePrimaryUnlock();
    }
  }, [vaultStore.isLoading, handlePrimaryUnlock]);

  const biometricsEnabled = vaultStore.settings.biometricsEnabled;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.screenBg,
        paddingTop: insets.top + 16,
        paddingBottom: insets.bottom + 16,
        paddingLeft: insets.left + 20,
        paddingRight: insets.right + 20,
      }}
    >
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        <View>
          <Text
            style={{
              fontFamily: 'Inter_18pt-Bold',
              color: theme.textPrimary,
            }}
            className="text-2xl tracking-tight"
          >
            VaultBox
          </Text>
          <Text
            style={{
              fontFamily: 'Inter_18pt-Regular',
              color: theme.textSecondary,
            }}
            className="mt-1 text-sm"
          >
            Local secrets and notes vault
          </Text>
        </View>

        <Card
          style={[
            metricsStyles.cardRadius,
            {
              backgroundColor: theme.surfaceBg,
              borderColor: theme.borderColor,
            },
          ]}
          className="items-center py-8"
        >
          <View
            style={{
              backgroundColor: theme.iconBadgeBg,
              borderColor: theme.borderColor,
            }}
            className="mb-5 h-20 w-20 items-center justify-center rounded-full border"
          >
            <LockIcon width={36} height={36} color={theme.textPrimary} />
          </View>

          <Text
            style={{
              fontFamily: 'Inter_18pt-SemiBold',
              color: theme.textPrimary,
            }}
            className="text-lg"
          >
            Vault Locked
          </Text>

          <Text
            style={{
              fontFamily: 'Inter_18pt-Regular',
              color: theme.textSecondary,
            }}
            className="mt-2 text-center text-sm"
          >
            {!biometricsEnabled
              ? 'Biometric lock is disabled in Settings'
              : biometryAvailable
                ? 'Verify your biometrics to access stored secrets'
                : 'Biometrics may be unavailable on emulator — use fallback unlock'}
          </Text>

          <View className="mt-6 w-full gap-3">
            <Button
              label={
                !biometricsEnabled
                  ? 'Unlock Vault'
                  : isAuthenticating
                    ? 'Checking...'
                    : 'Unlock with Biometrics'
              }
              onPress={handlePrimaryUnlock}
              disabled={isAuthenticating}
            />
            {biometricsEnabled ? (
              <Button
                label="Unlock (Emulator Fallback)"
                variant="secondary"
                onPress={unlockAndEnter}
              />
            ) : null}
          </View>
        </Card>

        <Text
          style={{
            fontFamily: 'Inter_18pt-Medium',
            color: theme.textMuted,
          }}
          className="text-center text-xs"
        >
          EncryptedStorage + AsyncStorage
        </Text>
      </View>
    </View>
  );
});