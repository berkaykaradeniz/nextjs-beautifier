import js_beautify from 'js-beautify';
import { BeautifyOptions, Language } from '../types';
import { detectLanguage } from '../utils/language-detection';

export class BeautifyService {
  private static instance: BeautifyService;

  static getInstance(): BeautifyService {
    if (!BeautifyService.instance) {
      BeautifyService.instance = new BeautifyService();
    }
    return BeautifyService.instance;
  }

  beautifyCode(code: string, language: Language, options: BeautifyOptions = {}): string {
    const defaultOptions: BeautifyOptions = {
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
      ...options
    };

    try {
      switch (language) {
        case 'javascript':
          return js_beautify(code, defaultOptions);
        case 'json':
          return js_beautify(code, { ...defaultOptions, e4x: false });
        case 'html':
          const htmlOptions = {
            ...defaultOptions,
            indent_inner_html: false,
            indent_body_inner_html: true,
            indent_head_inner_html: true
          };
          return (js_beautify as any).html(code, htmlOptions);
        case 'css':
        case 'scss':
          return (js_beautify as any).css(code, defaultOptions);
        default:
          return code;
      }
    } catch (error) {
      throw new Error(`Beautify error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  beautifyWithAutoDetection(code: string, options: BeautifyOptions = {}): { 
    code: string; 
    language: Language;
  } {
    const language = detectLanguage(code);
    const beautifiedCode = this.beautifyCode(code, language, options);
    
    return {
      code: beautifiedCode,
      language
    };
  }

  validateCode(code: string, language: Language): { isValid: boolean; error?: string } {
    if (!code.trim()) {
      return { isValid: false, error: 'Kod boş olamaz' };
    }

    try {
      this.beautifyCode(code, language);
      return { isValid: true };
    } catch (error) {
      return { 
        isValid: false, 
        error: error instanceof Error ? error.message : 'Bilinmeyen hata' 
      };
    }
  }
}
