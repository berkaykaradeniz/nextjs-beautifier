import { Settings, Tab } from '@/lib/types';
import { STORAGE_KEYS } from '@/lib/constants';

export class StorageService {
  static getSettings(): Settings | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error loading settings:', error);
      return null;
    }
  }

  static saveSettings(settings: Settings): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }

  static getTabs(): Tab[] | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TABS);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error loading tabs:', error);
      return null;
    }
  }

  static saveTabs(tabs: Tab[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.TABS, JSON.stringify(tabs));
    } catch (error) {
      console.error('Error saving tabs:', error);
    }
  }

  static getActiveTabId(): string | null {
    if (typeof window === 'undefined') return null;
    
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_TAB);
    } catch (error) {
      console.error('Error loading active tab:', error);
      return null;
    }
  }

  static saveActiveTabId(tabId: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_TAB, tabId);
    } catch (error) {
      console.error('Error saving active tab:', error);
    }
  }

  static clearAll(): void {
    if (typeof window === 'undefined') return;
    
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
}
