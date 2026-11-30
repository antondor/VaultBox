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
import { vaultStore } from '@/stores/VaultStore';
import { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export const SettingsScreen = observer(({ navigation }: Props) => {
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
        <SafeAreaView className="flex-1 bg-neutral-950">
            <View className="flex-1 justify-between py-4" style={metricsStyles.screenPadding}>
                <View className="gap-4">
                    <View className="mb-1 flex-row items-center justify-between">
                        <Title text="Settings" style={{ fontSize: 24 }} />
                        <Button
                            label="Back"
                            variant="outline"
                            className="h-10 px-3"
                            onPress={() => navigation.goBack()}
                        />
                    </View>

                    <Card className="gap-4" style={metricsStyles.cardRadius}>
                        <View className="flex-row items-center justify-between">
                            <View className="flex-1 pr-3">
                                <Text
                                    style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                                    className="text-sm text-neutral-100"
                                >
                                    Biometric Unlock
                                </Text>
                                <Text
                                    style={{ fontFamily: 'Inter_18pt-Regular' }}
                                    className="mt-0.5 text-xs text-neutral-400"
                                >
                                    Stored in AsyncStorage
                                </Text>
                            </View>
                            <Switch
                                value={vaultStore.settings.biometricsEnabled}
                                onValueChange={() => vaultStore.toggleBiometrics()}
                                trackColor={{ false: '#3F3F46', true: '#A1A1AA' }}
                                thumbColor="#FAFAFA"
                            />
                        </View>

                        <View className="h-px bg-neutral-800" />

                        <View className="flex-row items-center justify-between">
                            <View className="flex-1 pr-3">
                                <Text
                                    style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                                    className="text-sm text-neutral-100"
                                >
                                    Dark Theme
                                </Text>
                                <Text
                                    style={{ fontFamily: 'Inter_18pt-Regular' }}
                                    className="mt-0.5 text-xs text-neutral-400"
                                >
                                    Stored in AsyncStorage
                                </Text>
                            </View>
                            <Switch
                                value={vaultStore.settings.darkThemeEnabled}
                                onValueChange={() => vaultStore.toggleTheme()}
                                trackColor={{ false: '#3F3F46', true: '#A1A1AA' }}
                                thumbColor="#FAFAFA"
                            />
                        </View>
                    </Card>

                    <Card className="gap-3" style={metricsStyles.cardRadius}>
                        <Text
                            style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                            className="text-sm text-neutral-100"
                        >
                            Storage Inspector
                        </Text>

                        <View>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Medium' }}
                                className="text-xs text-neutral-300"
                            >
                                EncryptedStorage (Secrets)
                            </Text>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Regular' }}
                                className="mt-0.5 text-xs text-neutral-400"
                            >
                                Stored secrets count: {vaultStore.secrets.length}. Backed by Android Keystore and iOS Keychain.
                            </Text>
                        </View>

                        <View className="h-px bg-neutral-800" />

                        <View>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Medium' }}
                                className="text-xs text-neutral-300"
                            >
                                AsyncStorage (Preferences)
                            </Text>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Regular' }}
                                className="mt-0.5 text-xs text-neutral-400"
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