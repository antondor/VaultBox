import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: ViewProps) {
    return (
        <View
            className={cn(
                'rounded-2xl bg-neutral-900/90 border border-neutral-800 p-4',
                className,
            )}
            {...props}
        />
    );
}