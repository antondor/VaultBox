import React, { useEffect, useState } from 'react';
import { Keyboard, Pressable, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Card, Input } from '@/components/ui';
import { Title } from '@/components/Title';
import { toast } from '@/components/ToastBanner';
import { metricsStyles } from '@/theme/metrics';
import { useVaultTheme } from '@/theme/useVaultTheme';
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
  const theme = useVaultTheme();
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
      toast.show('Please enter both title and secret value');
      return;
    }

    setIsSaving(true);
    try {
      if (existingItem) {
        await vaultStore.updateSecret(existingItem.id, title, category, value);
        toast.show('Saved');
      } else {
        await vaultStore.addSecret(title, category, value);
        toast.show('Saved');
      }
      navigation.goBack();
    } catch {
      toast.show('Failed to save item');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.screenBg }}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View className="flex-1 justify-between py-4" style={metricsStyles.screenPadding}>
          <View>
            <View className="mb-5 flex-row items-center justify-between">
              <Title
                text={existingItem ? 'Edit Secret' : 'New Secret'}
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
              <View>
                <Text
                  style={{
                    fontFamily: 'Inter_18pt-Medium',
                    color: theme.textSecondary,
                  }}
                  className="mb-1.5 text-xs"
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
                  style={{
                    fontFamily: 'Inter_18pt-Medium',
                    color: theme.textSecondary,
                  }}
                  className="mb-2 text-xs"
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
                        style={{
                          backgroundColor: active
                            ? theme.textPrimary
                            : theme.elevatedBg,
                          borderColor: active
                            ? theme.textPrimary
                            : theme.borderColor,
                        }}
                        className="rounded-xl border px-3.5 py-2"
                      >
                        <Text
                          style={{
                            fontFamily: 'Inter_18pt-SemiBold',
                            color: active
                              ? theme.screenBg
                              : theme.textPrimary,
                          }}
                          className="text-xs"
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
                  style={{
                    fontFamily: 'Inter_18pt-Medium',
                    color: theme.textSecondary,
                  }}
                  className="mb-1.5 text-xs"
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
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}