import React from 'react';
import { Pressable, PressableProps, Text } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
    'h-12 flex-row items-center justify-center rounded-xl px-4 active:opacity-80',
    {
        variants: {
            variant: {
                default: 'bg-neutral-100',
                secondary: 'bg-neutral-800 border border-neutral-700',
                outline: 'bg-transparent border border-neutral-700',
                destructive: 'bg-red-950/70 border border-red-800/60',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    },
);

const buttonTextVariants = cva('text-sm font-semibold', {
    variants: {
        variant: {
            default: 'text-neutral-950',
            secondary: 'text-neutral-100',
            outline: 'text-neutral-200',
            destructive: 'text-red-300',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
});

export interface ButtonProps
    extends PressableProps,
    VariantProps<typeof buttonVariants> {
    label: string;
}

export function Button({ label, variant, className, ...props }: ButtonProps) {
    return (
        <Pressable className={cn(buttonVariants({ variant }), className)} {...props}>
            <Text
                style={{ fontFamily: 'Inter_18pt-SemiBold' }}
                className={cn(buttonTextVariants({ variant }))}
            >
                {label}
            </Text>
        </Pressable>
    );
}