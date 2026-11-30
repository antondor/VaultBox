import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { cn } from '@/lib/utils';

export function Input({ className, ...props }: TextInputProps) {
    return (
        <TextInput
            placeholderTextColor="#737373"
            style={{ fontFamily: 'Inter_18pt-Regular' }}
            className={cn(
                'h-12 rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 text-sm text-neutral-100',
                className,
            )}
            {...props}
        />
    );
}