import { Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

const { width } = Dimensions.get('window');

EStyleSheet.build({
    $rem: width < 380 ? 14 : 16,
});

export const metricsStyles = EStyleSheet.create({
    screenPadding: {
        paddingHorizontal: '1.25rem',
    },
    cardRadius: {
        borderRadius: '1rem',
    },
    '@media (min-width: 600)': {
        screenPadding: {
            paddingHorizontal: '2rem',
        },
    },
});