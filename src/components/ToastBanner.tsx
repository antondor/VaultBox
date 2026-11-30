import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from '@/components/ui';
import { metricsStyles } from '@/theme/metrics';

interface ToastPayload {
    message: string;
    duration?: number;
}

type ToastListener = (payload: ToastPayload) => void;

let currentListener: ToastListener | null = null;

export const toast = {
    show(message: string, duration = 2000) {
        currentListener?.({ message, duration });
    },
};

export function ToastBanner() {
    const insets = useSafeAreaInsets();
    const [payload, setPayload] = useState<ToastPayload | null>(null);
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(-12)).current;
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        currentListener = nextPayload => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }

            setPayload(nextPayload);
            opacity.setValue(0);
            translateY.setValue(-12);

            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 180,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: 180,
                    useNativeDriver: true,
                }),
            ]).start();

            timerRef.current = setTimeout(() => {
                Animated.parallel([
                    Animated.timing(opacity, {
                        toValue: 0,
                        duration: 180,
                        useNativeDriver: true,
                    }),
                    Animated.timing(translateY, {
                        toValue: -12,
                        duration: 180,
                        useNativeDriver: true,
                    }),
                ]).start(({ finished }) => {
                    if (finished) {
                        setPayload(null);
                    }
                });
            }, nextPayload.duration ?? 2000);
        };

        return () => {
            currentListener = null;
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [opacity, translateY]);

    if (!payload) {
        return null;
    }

    return (
        <View
            pointerEvents="none"
            style={{ top: insets.top + 8 }}
            className="absolute left-0 right-0 z-50"
        >
            <Animated.View
                style={[
                    metricsStyles.screenPadding,
                    { opacity, transform: [{ translateY }] },
                ]}
            >
                <Card
                    style={metricsStyles.cardRadius}
                    className="flex-row items-center gap-2.5 bg-neutral-900 border-neutral-700 py-3 px-4"
                >
                    <View className="h-6 w-6 items-center justify-center rounded-full bg-neutral-100">
                        <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                            <Path
                                d="M5 13L10 18L19 6"
                                stroke="#09090B"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </Svg>
                    </View>
                    <Text
                        style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                        className="flex-1 text-sm text-neutral-100"
                        numberOfLines={2}
                    >
                        {payload.message}
                    </Text>
                </Card>
            </Animated.View>
        </View>
    );
}