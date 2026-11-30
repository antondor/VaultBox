import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';
import { vaultStore } from '@/stores/VaultStore';

export interface VaultTheme {
  isDark: boolean;
  screenBg: string;
  surfaceBg: string;
  elevatedBg: string;
  borderColor: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  titleGradient: string[];
  cardGradients: Record<'passwords' | 'api_keys' | 'cards' | 'notes', string[]>;
  iconBadgeBg: string;
  checkBadgeBg: string;
  checkStroke: string;
  switchTrackFalse: string;
  switchTrackTrue: string;
  switchThumb: string;
  dividerColor: string;
  sheetHandleColor: string;
  backdropColor: string;
}

const DARK_THEME: VaultTheme = {
  isDark: true,
  screenBg: '#09090B',
  surfaceBg: '#18181B',
  elevatedBg: '#27272A',
  borderColor: '#3F3F46',
  textPrimary: '#FAFAFA',
  textSecondary: '#A1A1AA',
  textMuted: '#71717A',
  titleGradient: ['#FFFFFF', '#A1A1AA'],
  cardGradients: {
    passwords: ['#F4F4F5', '#A1A1AA'],
    api_keys: ['#E4E4E7', '#71717A'],
    cards: ['#FAFAFA', '#D4D4D8'],
    notes: ['#E4E4E7', '#A1A1AA'],
  },
  iconBadgeBg: '#27272A',
  checkBadgeBg: '#FAFAFA',
  checkStroke: '#09090B',
  switchTrackFalse: '#3F3F46',
  switchTrackTrue: '#A1A1AA',
  switchThumb: '#FAFAFA',
  dividerColor: '#27272A',
  sheetHandleColor: '#71717A',
  backdropColor: 'rgba(0, 0, 0, 0.7)',
};

const LIGHT_THEME: VaultTheme = {
  isDark: false,
  screenBg: '#F4F4F5',
  surfaceBg: '#FFFFFF',
  elevatedBg: '#E4E4E7',
  borderColor: '#D4D4D8',
  textPrimary: '#09090B',
  textSecondary: '#52525B',
  textMuted: '#71717A',
  titleGradient: ['#09090B', '#52525B'],
  cardGradients: {
    passwords: ['#09090B', '#52525B'],
    api_keys: ['#18181B', '#71717A'],
    cards: ['#09090B', '#3F3F46'],
    notes: ['#18181B', '#52525B'],
  },
  iconBadgeBg: '#F4F4F5',
  checkBadgeBg: '#09090B',
  checkStroke: '#FFFFFF',
  switchTrackFalse: '#D4D4D8',
  switchTrackTrue: '#18181B',
  switchThumb: '#FFFFFF',
  dividerColor: '#E4E4E7',
  sheetHandleColor: '#A1A1AA',
  backdropColor: 'rgba(9, 9, 11, 0.45)',
};

export function useVaultTheme(): VaultTheme {
  const isDark = vaultStore.settings.darkThemeEnabled;
  const { setColorScheme } = useNativeWindColorScheme();
  const rnScheme = useColorScheme();

  useEffect(() => {
    const targetScheme = isDark ? 'dark' : 'light';
    if (rnScheme !== targetScheme) {
      setColorScheme(targetScheme);
    }
  }, [isDark, rnScheme, setColorScheme]);

  return isDark ? DARK_THEME : LIGHT_THEME;
}