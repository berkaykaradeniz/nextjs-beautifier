import { create } from 'zustand';
import { Language, BeautifyOptions } from '../types';

interface TabData {
  id: number;
  title: string;
  language: Language;
  code: string;
}

interface TabsStore {
  tabs: TabData[];
  activeTabId: number | null;
  tabCounter: number;
  settings: BeautifyOptions;
  
  // Actions
  addTab: () => void;
  closeTab: (tabId: number) => void;
  updateTabCode: (tabId: number, code: string) => void;
  updateTabLanguage: (tabId: number, language: Language) => void;
  updateTabTitle: (tabId: number, title: string) => void;
  setActiveTab: (tabId: number | null) => void;
  updateSettings: (settings: Partial<BeautifyOptions>) => void;
}

export const useTabsStore = create<TabsStore>((set, get) => ({
  tabs: [],
  activeTabId: null,
  tabCounter: 1,
  settings: {
    indent_size: 4,
    indent_char: ' ',
    indent_with_tabs: false,
    max_preserve_newlines: 2,
    preserve_newlines: true,
    keep_array_indentation: false,
    break_chained_methods: false,
    space_before_conditional: true,
    jslint_happy: false,
    brace_style: 'collapse',
    space_after_anon_function: false,
    wrap_line_length: 120,
    unescape_strings: false,
    e4x: false,
    end_with_newline: false,
    comma_first: false,
    operator_position: 'before-newline'
  },

  addTab: () => {
    const state = get();
    const newTab: TabData = {
      id: Date.now(),
      title: `Sekme ${state.tabCounter}`,
      language: 'auto',
      code: ''
    };
    
    set({
      tabs: [...state.tabs, newTab],
      activeTabId: newTab.id,
      tabCounter: state.tabCounter + 1
    });
  },

  closeTab: (tabId) => {
    set(state => {
      if (state.tabs.length <= 1) {
        return state; // Can't close the last tab
      }
      
      const tabIndex = state.tabs.findIndex(tab => tab.id === tabId);
      const newTabs = state.tabs.filter(tab => tab.id !== tabId);
      const newActiveTab = newTabs[Math.max(0, tabIndex - 1)];
      
      return {
        ...state,
        tabs: newTabs,
        activeTabId: newActiveTab?.id || null
      };
    });
  },

  updateTabCode: (tabId, code) => {
    set(state => {
      const current = state.tabs.find(t => t.id === tabId);
      if (!current || current.code === code) return state;
      return {
        ...state,
        tabs: state.tabs.map(tab =>
          tab.id === tabId ? { ...tab, code } : tab
        )
      };
    });
  },

  updateTabLanguage: (tabId, language) => {
    set(state => {
      const current = state.tabs.find(t => t.id === tabId);
      if (!current || current.language === language) return state;
      return {
        ...state,
        tabs: state.tabs.map(tab =>
          tab.id === tabId ? { ...tab, language } : tab
        )
      };
    });
  },

  updateTabTitle: (tabId, title) => {
    set(state => ({
      ...state,
      tabs: state.tabs.map(tab => 
        tab.id === tabId ? { ...tab, title } : tab
      )
    }));
  },

  setActiveTab: (tabId) => {
    set(state => {
      if (state.activeTabId === tabId) return state;
      return { ...state, activeTabId: tabId };
    });
  },

  updateSettings: (newSettings) => {
    set(state => ({
      ...state,
      settings: { ...state.settings, ...newSettings }
    }));
  }
}));
