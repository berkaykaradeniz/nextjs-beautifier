'use client';

import { useState, useEffect, useCallback } from 'react';
import { Tab, Language } from '@/lib/types';
import { StorageService } from '@/lib/utils';
import { DEFAULT_SETTINGS } from '@/lib/constants';

export function useTabs() {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [tabCounter, setTabCounter] = useState(1);

  // Load tabs from storage on mount
  useEffect(() => {
    const savedTabs = StorageService.getTabs();
    const savedActiveTabId = StorageService.getActiveTabId();
    
    if (savedTabs && savedTabs.length > 0) {
      setTabs(savedTabs);
      setActiveTabId(savedActiveTabId || savedTabs[0].id);
      
      // Calculate tab counter based on existing tabs
      const maxTabNumber = Math.max(
        ...savedTabs.map(tab => {
          const match = tab.title.match(/Sekme (\d+)/);
          return match ? parseInt(match[1]) : 0;
        })
      );
      setTabCounter(maxTabNumber + 1);
    } else {
      // Create first tab if no saved tabs
      addTab();
    }
  }, []);

  // Save tabs to storage whenever they change
  useEffect(() => {
    if (tabs.length > 0) {
      StorageService.saveTabs(tabs);
    }
  }, [tabs]);

  // Save active tab to storage
  useEffect(() => {
    if (activeTabId) {
      StorageService.saveActiveTabId(activeTabId);
    }
  }, [activeTabId]);

  const addTab = useCallback(() => {
    const newTab: Tab = {
      id: `tab-${Date.now()}`,
      title: `Sekme ${tabCounter}`,
      language: 'auto',
      code: '',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
    setTabCounter(prev => prev + 1);
    
    return newTab;
  }, [tabCounter]);

  const closeTab = useCallback((tabId: string) => {
    if (tabs.length <= 1) {
      return; // Can't close the last tab
    }
    
    const tabIndex = tabs.findIndex(tab => tab.id === tabId);
    const newTabs = tabs.filter(tab => tab.id !== tabId);
    
    setTabs(newTabs);
    
    // Switch to another tab if closing active tab
    if (activeTabId === tabId) {
      const newActiveTab = newTabs[Math.max(0, tabIndex - 1)];
      setActiveTabId(newActiveTab?.id || null);
    }
  }, [tabs, activeTabId]);

  const updateTab = useCallback((tabId: string, updates: Partial<Tab>) => {
    setTabs(prev => prev.map(tab => 
      tab.id === tabId 
        ? { ...tab, ...updates, updatedAt: new Date() }
        : tab
    ));
  }, []);

  const updateTabCode = useCallback((tabId: string, code: string) => {
    updateTab(tabId, { code });
  }, [updateTab]);

  const updateTabLanguage = useCallback((tabId: string, language: Language) => {
    updateTab(tabId, { language });
  }, [updateTab]);

  const updateTabTitle = useCallback((tabId: string, title: string) => {
    updateTab(tabId, { title });
  }, [updateTab]);

  const clearTab = useCallback((tabId: string) => {
    updateTab(tabId, { code: '' });
  }, [updateTab]);

  const duplicateTab = useCallback((tabId: string) => {
    const tabToDuplicate = tabs.find(tab => tab.id === tabId);
    if (!tabToDuplicate) return;

    const newTab: Tab = {
      ...tabToDuplicate,
      id: `tab-${Date.now()}`,
      title: `${tabToDuplicate.title} (Kopya)`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
  }, [tabs]);

  const activeTab = tabs.find(tab => tab.id === activeTabId);

  return {
    tabs,
    activeTab,
    activeTabId,
    addTab,
    closeTab,
    updateTab,
    updateTabCode,
    updateTabLanguage,
    updateTabTitle,
    clearTab,
    duplicateTab,
    setActiveTabId
  };
}
