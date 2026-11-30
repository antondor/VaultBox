import React from 'react';
import { Text, TextStyle } from 'react-native';
import RawMaskedView, { MaskedViewProps } from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

const MaskedView = RawMaskedView as unknown as React.ComponentType<
    MaskedViewProps & { children?: React.ReactNode }
>;

export interface TitleProps {
    text: string;
    colors?: string[];
    style?: TextStyle;
}

export function Title({
    text,
    colors = ['#FAFAFA', '#A1A1AA'],
    style,
}: TitleProps) {
    return (
        <MaskedView
            maskElement={
                <Text
                    style={[
                        { fontFamily: 'Inter_18pt-Bold', fontSize: 22 },
                        style,
                    ]}
                >
                    {text}
                </Text>
            }
        >
            <LinearGradient
                colors={colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
            >
                <Text
                    style={[
                        { fontFamily: 'Inter_18pt-Bold', fontSize: 22, opacity: 0 },
                        style,
                    ]}
                >
                    {text}
                </Text>
            </LinearGradient>
        </MaskedView>
    );
}