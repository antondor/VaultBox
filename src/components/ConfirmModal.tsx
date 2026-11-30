import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { Button, Card } from '@/components/ui';
import { metricsStyles } from '@/theme/metrics';

export interface ConfirmModalProps {
    visible: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    destructive?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmModal({
    visible,
    title,
    description,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    destructive = false,
    onConfirm,
    onCancel,
}: ConfirmModalProps) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onCancel}
        >
            <View className="flex-1 items-center justify-center bg-black/70">
                <Pressable className="absolute inset-0" onPress={onCancel} />
                <View className="w-full" style={metricsStyles.screenPadding}>
                    <Card
                        style={metricsStyles.cardRadius}
                        className="gap-4 bg-neutral-900 border-neutral-700 p-5"
                    >
                        <View className="gap-1.5">
                            <Text
                                style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                                className="text-base text-neutral-100"
                            >
                                {title}
                            </Text>
                            <Text
                                style={{ fontFamily: 'Inter_18pt-Regular' }}
                                className="text-xs leading-5 text-neutral-400"
                            >
                                {description}
                            </Text>
                        </View>

                        <View className="flex-row gap-2.5 pt-1">
                            <Button
                                label={cancelLabel}
                                variant="secondary"
                                className="flex-1 h-11"
                                onPress={onCancel}
                            />
                            <Button
                                label={confirmLabel}
                                variant={destructive ? 'destructive' : 'default'}
                                className="flex-1 h-11"
                                onPress={onConfirm}
                            />
                        </View>
                    </Card>
                </View>
            </View>
        </Modal>
    );
}