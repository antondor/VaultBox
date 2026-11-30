import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { showMessage } from 'react-native-flash-message';
import { Button, Card, Input } from '@/components/ui';
import { Title } from '@/components/Title';
import { metricsStyles } from '@/theme/metrics';
import { vaultStore } from '@/stores/VaultStore';
import { RootStackParamList } from '@/navigation/types';
import { SecretCategory } from '@/types/vault';

type Props = NativeStackScreenProps<RootStackParamList, 'SecretForm'>;

const CATEGORIES: { key: SecretCategory; label: string }[] = [
    { key: 'passwords', label: 'Password' },
    { key: 'api_keys', label: 'API Key' },
    { key: 'cards', label: 'Card' },
    { key: 'notes', label: 'Note' },
];

export function SecretFormScreen({ navigation, route }: Props) {
    const editingId = route.params?.secretId;
    const existingItem = editingId
        ? vaultStore.secrets.find(item => item.id === editingId)
        : undefined;

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState<SecretCategory>('passwords');
    const [value, setValue] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (existingItem) {
            setTitle(existingItem.title);
            setCategory(existingItem.category);
            setValue(existingItem.value);
        }
    }, [existingItem]);

    const handleSave = async () => {
        if (!title.trim() || !value.trim()) {
            showMessage({
                message: 'Please enter both title and secret value',
                type: 'warning',
            });
            return;
        }

        setIsSaving(true);
        try {
            if (existingItem) {
                await vaultStore.updateSecret(existingItem.id, title, category, value);
                showMessage({
                    message: 'Updated in EncryptedStorage',
                    type: 'success',
                });
            } else {
                await vaultStore.addSecret(title, category, value);
                showMessage({
                    message: 'Saved to EncryptedStorage',
                    type: 'success',
                });
            }
            navigation.goBack();
        } catch {
            showMessage({
                message: 'Failed to save item',
                type: 'danger',
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-neutral-950">
            <View className="flex-1 justify-between py-4" style={metricsStyles.screenPadding}>
                <View>
                    <View className="mb-5 flex-row items-center justify-between">
                        <Title
                            text={existingItem ? 'Edit Secret' : 'New Secret'}
                            style={{ fontSize: 24 }}
                        />
                        <Button
                            label="Back"
                            variant="outline"
                            className="h-10 px-3"
                            onPress={() => navigation.goBack()}
                        />
                    </View>

                    <Card className="gap-4" style={metricsStyles.cardRadius}>
                        <View>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Medium' }}
                                className="mb-1.5 text-xs text-neutral-400"
                            >
                                Title
                            </Text>
                            <Input
                                placeholder="e.g. GitHub Token or Wi-Fi"
                                value={title}
                                onChangeText={setTitle}
                            />
                        </View>

                        <View>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Medium' }}
                                className="mb-2 text-xs text-neutral-400"
                            >
                                Category
                            </Text>
                            <View className="flex-row flex-wrap gap-2">
                                {CATEGORIES.map(item => {
                                    const active = category === item.key;
                                    return (
                                        <Pressable
                                            key={item.key}
                                            onPress={() => setCategory(item.key)}
                                            className={
                                                active
                                                    ? 'rounded-xl bg-neutral-100 px-3.5 py-2'
                                                    : 'rounded-xl bg-neutral-800 border border-neutral-700 px-3.5 py-2'
                                            }
                                        >
                                            <Text
                                                style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                                                className={
                                                    active
                                                        ? 'text-xs text-neutral-950'
                                                        : 'text-xs text-neutral-300'
                                                }
                                            >
                                                {item.label}
                                            </Text>
                                        </Pressable>
                                    );
                                })}
                            </View>
                        </View>

                        <View>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Medium' }}
                                className="mb-1.5 text-xs text-neutral-400"
                            >
                                Secret Value / Note
                            </Text>
                            <Input
                                placeholder="Enter password, key, or note"
                                value={value}
                                onChangeText={setValue}
                                multiline
                                className="h-28 py-3"
                                textAlignVertical="top"
                            />
                        </View>
                    </Card>
                </View>

                <Button
                    label={isSaving ? 'Saving...' : 'Save'}
                    onPress={handleSave}
                    disabled={isSaving}
                />
            </View>
        </SafeAreaView>
    );
}