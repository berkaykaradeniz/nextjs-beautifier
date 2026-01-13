import { Language, KeyboardShortcut } from '@/lib/types';

export const SUPPORTED_LANGUAGES: Record<Language, string> = {
  javascript: 'JavaScript',
  json: 'JSON',
  html: 'HTML',
  css: 'CSS',
  scss: 'SCSS/SASS',
  auto: 'Otomatik Tespit'
};

export const FILE_EXTENSIONS: Record<string, Language> = {
  'js': 'javascript',
  'jsx': 'javascript',
  'ts': 'javascript',
  'tsx': 'javascript',
  'json': 'json',
  'html': 'html',
  'htm': 'html',
  'css': 'css',
  'scss': 'scss',
  'sass': 'scss'
};

export const DEFAULT_SETTINGS = {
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
  operator_position: 'before-newline',
  theme: 'system' as const,
  autoSave: true,
  showLineNumbers: false,
  wordWrap: true
};

export const KEYBOARD_SHORTCUTS: Omit<KeyboardShortcut, 'action'>[] = [
  {
    key: 't',
    ctrlKey: true,
    description: 'Yeni sekme ekle'
  },
  {
    key: 'w',
    ctrlKey: true,
    description: 'Aktif sekmeyi kapat'
  },
  {
    key: 'Enter',
    ctrlKey: true,
    description: 'Kodu düzenle'
  },
  {
    key: 'l',
    ctrlKey: true,
    description: 'Temizle'
  },
  {
    key: 'c',
    ctrlKey: true,
    shiftKey: true,
    description: 'Kopyala'
  },
  {
    key: 's',
    ctrlKey: true,
    description: 'Kaydet'
  }
];

export const STORAGE_KEYS = {
  SETTINGS: 'beautifier-settings',
  TABS: 'beautifier-tabs',
  ACTIVE_TAB: 'beautifier-active-tab'
} as const;

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
} as const;

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536
} as const;
