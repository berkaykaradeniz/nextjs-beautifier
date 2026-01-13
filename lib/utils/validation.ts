import { Language, BeautifyOptions } from '@/lib/types';

export class ValidationService {
  static validateCode(code: string): { isValid: boolean; error?: string } {
    if (!code || code.trim().length === 0) {
      return { isValid: false, error: 'Kod boş olamaz' };
    }
    
    if (code.length > 1000000) { // 1MB limit
      return { isValid: false, error: 'Kod çok büyük (maksimum 1MB)' };
    }
    
    return { isValid: true };
  }

  static validateLanguage(language: Language): { isValid: boolean; error?: string } {
    const validLanguages: Language[] = ['javascript', 'json', 'html', 'css', 'scss', 'auto'];
    
    if (!validLanguages.includes(language)) {
      return { 
        isValid: false, 
        error: `Geçersiz dil: ${language}` 
      };
    }
    
    return { isValid: true };
  }

  static validateOptions(options: BeautifyOptions): { isValid: boolean; error?: string } {
    if (options.indent_size !== undefined) {
      if (typeof options.indent_size !== 'number' || options.indent_size < 1 || options.indent_size > 8) {
        return { 
          isValid: false, 
          error: 'Indent boyutu 1-8 arasında olmalı' 
        };
      }
    }
    
    if (options.wrap_line_length !== undefined) {
      if (typeof options.wrap_line_length !== 'number' || options.wrap_line_length < 40 || options.wrap_line_length > 200) {
        return { 
          isValid: false, 
          error: 'Satır uzunluğu 40-200 arasında olmalı' 
        };
      }
    }
    
    if (options.max_preserve_newlines !== undefined) {
      if (typeof options.max_preserve_newlines !== 'number' || options.max_preserve_newlines < 0 || options.max_preserve_newlines > 10) {
        return { 
          isValid: false, 
          error: 'Maksimum satır sayısı 0-10 arasında olmalı' 
        };
      }
    }
    
    return { isValid: true };
  }

  static sanitizeFilename(filename: string): string {
    return filename
      .replace(/[<>:"/\\|?*]/g, '_')
      .replace(/\s+/g, '_')
      .toLowerCase();
  }
}
