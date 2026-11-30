import React, { useCallback, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ReactNativeBiometrics from 'react-native-biometrics';
import { observer } from 'mobx-react-lite';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LockIcon from '@/assets/icons/lock.svg';
import { Button, Card } from '@/components/ui';
import { toast } from '@/components/ToastBanner';
import { metricsStyles } from '@/theme/metrics';
import { vaultStore } from '@/stores/VaultStore';
import { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Lock'>;

const rnBiometrics = new ReactNativeBiometrics();

export const LockScreen = observer(({ navigation }: Props) => {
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
        <LinearGradient
            colors={['#09090B', '#18181B', '#09090B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="flex-1 justify-between py-12"
            style={metricsStyles.screenPadding}
        >
            <View className="mt-6">
                <Text
                    style={{ fontFamily: 'Inter_18pt-Bold' }}
                    className="text-2xl tracking-tight text-neutral-50"
                >
                    VaultBox
                </Text>
                <Text
                    style={{ fontFamily: 'Inter_18pt-Regular' }}
                    className="mt-1 text-sm text-neutral-400"
                >
                    Local secrets and notes vault
                </Text>
            </View>

            <Card className="items-center py-8" style={metricsStyles.cardRadius}>
                <View className="mb-5 h-20 w-20 items-center justify-center rounded-full bg-neutral-800/80 border border-neutral-700">
                    <LockIcon width={36} height={36} />
                </View>

                <Text
                    style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                    className="text-lg text-neutral-100"
                >
                    Vault Locked
                </Text>

                <Text
                    style={{ fontFamily: 'Inter_18pt-Regular' }}
                    className="mt-2 text-center text-sm text-neutral-400"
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
                style={{ fontFamily: 'Inter_18pt-Medium' }}
                className="text-center text-xs text-neutral-500"
            >
                VaultBox
            </Text>
        </LinearGradient>
    );
});