import React, { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import Clipboard from '@react-native-clipboard/clipboard';
import { showMessage } from 'react-native-flash-message';
import { observer } from 'mobx-react-lite';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card } from '@/components/ui';
import { Title } from '@/components/Title';
import { metricsStyles } from '@/theme/metrics';
import { vaultStore } from '@/stores/VaultStore';
import { RootStackParamList } from '@/navigation/types';
import { SecretCategory, SecretItem } from '@/types/vault';
import { toast } from '@/components/ToastBanner';

type Props = NativeStackScreenProps<RootStackParamList, 'Vault'>;

const CATEGORY_LABELS: Record<SecretCategory, string> = {
    passwords: 'Password',
    api_keys: 'API Key',
    cards: 'Card',
    notes: 'Note',
};

const CARD_GRADIENTS: Record<SecretCategory, string[]> = {
    passwords: ['#F4F4F5', '#A1A1AA'],
    api_keys: ['#E4E4E7', '#71717A'],
    cards: ['#FAFAFA', '#D4D4D8'],
    notes: ['#E4E4E7', '#A1A1AA'],
};

export const VaultScreen = observer(({ navigation }: Props) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [selectedSecret, setSelectedSecret] = useState<SecretItem | null>(null);
    const snapPoints = useMemo(() => ['34%'], []);

    const handleOpenSheet = useCallback((item: SecretItem) => {
        setSelectedSecret(item);
        bottomSheetRef.current?.expand();
    }, []);

    const handleCloseSheet = useCallback(() => {
        bottomSheetRef.current?.close();
    }, []);

    const handleCopySecret = useCallback(() => {
        if (!selectedSecret) {
            return;
        }
        Clipboard.setString(selectedSecret.value);
        toast.show('Copied');
        handleCloseSheet();
    }, [selectedSecret, handleCloseSheet]);

    const handleEditSecret = useCallback(() => {
        if (!selectedSecret) {
            return;
        }
        const targetId = selectedSecret.id;
        handleCloseSheet();
        navigation.navigate('SecretForm', { secretId: targetId });
    }, [selectedSecret, handleCloseSheet, navigation]);

    const handleDeleteSecret = useCallback(async () => {
        if (!selectedSecret) {
            return;
        }
        const targetId = selectedSecret.id;
        handleCloseSheet();
        await vaultStore.deleteSecret(targetId);
        toast.show('Deleted');
    }, [selectedSecret, handleCloseSheet]);

    const handleLockVault = useCallback(() => {
        vaultStore.setUnlocked(false);
        navigation.reset({
            index: 0,
            routes: [{ name: 'Lock' }],
        });
    }, [navigation]);

    return (
        <SafeAreaView className="flex-1 bg-neutral-950">
            <View className="flex-1 pt-4" style={metricsStyles.screenPadding}>
                <View className="mb-5 flex-row items-center justify-between">
                    <View>
                        <Title
                            text="Vault"
                            colors={['#FFFFFF', '#A1A1AA']}
                            style={{ fontSize: 28 }}
                        />
                        <Text
                            style={{ fontFamily: 'Inter_18pt-Regular' }}
                            className="mt-0.5 text-xs text-neutral-400"
                        >
                            Total {vaultStore.secrets.length}
                        </Text>
                    </View>

                    <View className="flex-row gap-2">
                        <Button
                            label="Settings"
                            variant="secondary"
                            className="h-10 px-3"
                            onPress={() => navigation.navigate('Settings')}
                        />
                        <Button
                            label="Lock"
                            variant="outline"
                            className="h-10 px-3"
                            onPress={handleLockVault}
                        />
                    </View>
                </View>

                <Button
                    label="+ Add Secret"
                    className="mb-4"
                    onPress={() => navigation.navigate('SecretForm')}
                />

                <FlatList
                    data={vaultStore.secrets}
                    keyExtractor={item => item.id}
                    contentContainerStyle={{ gap: 12, paddingBottom: 32 }}
                    ListEmptyComponent={
                        <Card className="items-center py-8" style={metricsStyles.cardRadius}>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Medium' }}
                                className="text-sm text-neutral-300"
                            >
                                No secrets yet
                            </Text>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Regular' }}
                                className="mt-1 text-center text-xs text-neutral-500"
                            >
                                Add your first item to test EncryptedStorage
                            </Text>
                        </Card>
                    }
                    renderItem={({ item }) => (
                        <Pressable onPress={() => handleOpenSheet(item)}>
                            <Card style={metricsStyles.cardRadius}>
                                <View className="mb-2 flex-row items-center justify-between">
                                    <Text
                                        style={{ fontFamily: 'Inter_18pt-Medium' }}
                                        className="text-xs text-neutral-400"
                                    >
                                        {CATEGORY_LABELS[item.category]}
                                    </Text>
                                    <Text
                                        style={{ fontFamily: 'Inter_18pt-Regular' }}
                                        className="text-xs text-neutral-500"
                                    >
                                        Actions
                                    </Text>
                                </View>

                                <Title
                                    text={item.title}
                                    colors={CARD_GRADIENTS[item.category]}
                                    style={{ fontSize: 18 }}
                                />

                                <Text
                                    style={{ fontFamily: 'Inter_18pt-Regular' }}
                                    className="mt-2 text-xs text-neutral-500"
                                >
                                    ••••••••••••
                                </Text>
                            </Card>
                        </Pressable>
                    )}
                />
            </View>

            <BottomSheet
                ref={bottomSheetRef}
                index={-1}
                snapPoints={snapPoints}
                enablePanDownToClose
                backgroundStyle={{ backgroundColor: '#18181B' }}
                handleIndicatorStyle={{ backgroundColor: '#71717A' }}
            >
                <BottomSheetView className="flex-1 px-5 pt-2">
                    <Text
                        style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                        className="mb-4 text-base text-neutral-100"
                        numberOfLines={1}
                    >
                        {selectedSecret?.title ?? 'Action'}
                    </Text>

                    <View className="gap-2.5">
                        <Button label="Copy Secret" onPress={handleCopySecret} />
                        <Button
                            label="Edit"
                            variant="secondary"
                            onPress={handleEditSecret}
                        />
                        <Button
                            label="Delete"
                            variant="destructive"
                            onPress={handleDeleteSecret}
                        />
                    </View>
                </BottomSheetView>
            </BottomSheet>
        </SafeAreaView>
    );
});