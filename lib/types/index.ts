export interface BeautifyOptions {
  indent_size?: number;
  indent_char?: string;
  indent_with_tabs?: boolean;
  max_preserve_newlines?: number;
  preserve_newlines?: boolean;
  keep_array_indentation?: boolean;
  break_chained_methods?: boolean;
  space_before_conditional?: boolean;
  jslint_happy?: boolean;
  brace_style?: string;
  space_after_anon_function?: boolean;
  wrap_line_length?: number;
  unescape_strings?: boolean;
  e4x?: boolean;
  end_with_newline?: boolean;
  comma_first?: boolean;
  operator_position?: string;
}

export type Language = 'javascript' | 'json' | 'html' | 'css' | 'scss' | 'auto';

export interface Tab {
  id: string;
  title: string;
  language: Language;
  code: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  text: string;
  type: 'success' | 'error' | 'info';
  timestamp: Date;
}

export interface Settings extends BeautifyOptions {
  theme: 'light' | 'dark' | 'system';
  autoSave: boolean;
  showLineNumbers: boolean;
  wordWrap: boolean;
}

export interface FileUploadResult {
  content: string;
  name: string;
  extension: string;
  language: Language;
}

export type KeyboardShortcut = {
  key: string;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  action: () => void;
  description: string;
};
