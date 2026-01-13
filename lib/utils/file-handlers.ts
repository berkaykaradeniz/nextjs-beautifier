import { FileUploadResult } from '@/lib/types';
import { getLanguageFromExtension, getFileExtension } from './language-detection';

export class FileHandlerService {
  static async readFile(file: File): Promise<FileUploadResult> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const extension = getFileExtension(file.name);
        const language = getLanguageFromExtension(extension) || 'auto';
        
        resolve({
          content,
          name: file.name,
          extension,
          language
        });
      };
      
      reader.onerror = () => {
        reject(new Error('Dosya okunamadı'));
      };
      
      reader.readAsText(file);
    });
  }

  static downloadFile(content: string, filename: string, mimeType: string = 'text/plain'): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    URL.revokeObjectURL(url);
  }

  static validateFile(file: File): { isValid: boolean; error?: string } {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedExtensions = ['js', 'jsx', 'ts', 'tsx', 'json', 'html', 'htm', 'css', 'scss', 'sass'];
    
    if (file.size > maxSize) {
      return { isValid: false, error: 'Dosya boyutu 10MB\'dan büyük olamaz' };
    }
    
    const extension = getFileExtension(file.name);
    if (!allowedExtensions.includes(extension)) {
      return { 
        isValid: false, 
        error: `Desteklenmeyen dosya formatı: ${extension}` 
      };
    }
    
    return { isValid: true };
  }

  static formatFilename(baseName: string, language: string): string {
    const extensionMap: Record<string, string> = {
      javascript: 'js',
      json: 'json',
      html: 'html',
      css: 'css',
      scss: 'scss',
      auto: 'txt'
    };
    
    const extension = extensionMap[language] || 'txt';
    return `${baseName}.${extension}`;
  }
}
