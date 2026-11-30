export type SecretCategory = 'passwords' | 'api_keys' | 'cards' | 'notes';

export interface SecretItem {
    id: string;
    title: string;
    category: SecretCategory;
    value: string;
    createdAt: string;
    updatedAt: string;
}

export interface VaultSettings {
    biometricsEnabled: boolean;
    darkThemeEnabled: boolean;
}