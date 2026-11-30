import { makeAutoObservable, runInAction } from 'mobx';
import EncryptedStorage from 'react-native-encrypted-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SecretCategory, SecretItem, VaultSettings } from '@/types/vault';

const SECRETS_STORAGE_KEY = 'vaultbox_encrypted_secrets_v1';
const SETTINGS_STORAGE_KEY = 'vaultbox_async_settings_v1';

const DEFAULT_SETTINGS: VaultSettings = {
    biometricsEnabled: true,
    darkThemeEnabled: true,
};

export class VaultStore {
    secrets: SecretItem[] = [];
    settings: VaultSettings = { ...DEFAULT_SETTINGS };
    isUnlocked = false;
    isLoading = true;

    constructor() {
        makeAutoObservable(this);
    }

    async hydrate() {
        runInAction(() => {
            this.isLoading = true;
        });

        try {
            const [rawSecrets, rawSettings] = await Promise.all([
                EncryptedStorage.getItem(SECRETS_STORAGE_KEY),
                AsyncStorage.getItem(SETTINGS_STORAGE_KEY),
            ]);

            const parsedSecrets: SecretItem[] = rawSecrets ? JSON.parse(rawSecrets) : [];
            const parsedSettings: VaultSettings = rawSettings
                ? { ...DEFAULT_SETTINGS, ...JSON.parse(rawSettings) }
                : { ...DEFAULT_SETTINGS };

            runInAction(() => {
                this.secrets = parsedSecrets;
                this.settings = parsedSettings;
            });
        } finally {
            runInAction(() => {
                this.isLoading = false;
            });
        }
    }

    setUnlocked(value: boolean) {
        this.isUnlocked = value;
    }

    async addSecret(title: string, category: SecretCategory, value: string) {
        const now = new Date().toISOString();
        const newItem: SecretItem = {
            id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            title: title.trim(),
            category,
            value,
            createdAt: now,
            updatedAt: now,
        };

        const nextSecrets = [newItem, ...this.secrets];
        await EncryptedStorage.setItem(SECRETS_STORAGE_KEY, JSON.stringify(nextSecrets));

        runInAction(() => {
            this.secrets = nextSecrets;
        });
    }

    async updateSecret(id: string, title: string, category: SecretCategory, value: string) {
        const now = new Date().toISOString();
        const nextSecrets = this.secrets.map(item =>
            item.id === id
                ? { ...item, title: title.trim(), category, value, updatedAt: now }
                : item,
        );

        await EncryptedStorage.setItem(SECRETS_STORAGE_KEY, JSON.stringify(nextSecrets));

        runInAction(() => {
            this.secrets = nextSecrets;
        });
    }

    async deleteSecret(id: string) {
        const nextSecrets = this.secrets.filter(item => item.id !== id);
        await EncryptedStorage.setItem(SECRETS_STORAGE_KEY, JSON.stringify(nextSecrets));

        runInAction(() => {
            this.secrets = nextSecrets;
        });
    }

    async toggleBiometrics() {
        const nextSettings: VaultSettings = {
            ...this.settings,
            biometricsEnabled: !this.settings.biometricsEnabled,
        };
        await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(nextSettings));

        runInAction(() => {
            this.settings = nextSettings;
        });
    }

    async toggleTheme() {
        const nextSettings: VaultSettings = {
            ...this.settings,
            darkThemeEnabled: !this.settings.darkThemeEnabled,
        };
        await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(nextSettings));

        runInAction(() => {
            this.settings = nextSettings;
        });
    }

    async resetAll() {
        await Promise.all([
            EncryptedStorage.removeItem(SECRETS_STORAGE_KEY),
            AsyncStorage.removeItem(SETTINGS_STORAGE_KEY),
        ]);

        runInAction(() => {
            this.secrets = [];
            this.settings = { ...DEFAULT_SETTINGS };
            this.isUnlocked = false;
        });
    }
}

export const vaultStore = new VaultStore();