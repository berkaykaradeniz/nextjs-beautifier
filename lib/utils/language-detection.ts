import { Language } from '../types';

export function detectLanguage(code: string): Language {
  const trimmedCode = code.trim();
  
  // Remove quotes and escape characters
  const cleanCode = trimmedCode
    .replace(/^["']|["']$/g, '') // Remove surrounding quotes
    .replace(/\\["']/g, "'") // Remove escaped quotes
    .trim();

  // JSON detection - more robust
  if (
    (cleanCode.startsWith('{') && cleanCode.endsWith('}')) ||
    (cleanCode.startsWith('[') && cleanCode.endsWith(']')) ||
    (cleanCode.startsWith('"') && cleanCode.endsWith('"'))
  ) {
    try {
      JSON.parse(cleanCode);
      return 'json';
    } catch (e) {
      // Not valid JSON, continue checking
    }
  }

  // HTML detection - more comprehensive
  const htmlPatterns = [
    /<!DOCTYPE\s+html/i,
    /<html[\s>]/i,
    /<head[\s>]/i,
    /<body[\s>]/i,
    /<div[\s>]/i,
    /<script[\s>]/i,
    /<style[\s>]/i,
    /<link[\s>]/i,
    /<meta[\s>]/i
  ];
  
  if (htmlPatterns.some(pattern => pattern.test(cleanCode))) {
    return 'html';
  }

  // CSS/SCSS detection - improved
  const cssIndicators = [
    '{', '}', ':', ';', '#', '.', 'color:', 'background:', 'margin:', 'padding:', 
    'font-size:', 'display:', 'position:', 'width:', 'height:', 'border:',
    '@media', '@import', '@font-face', 'animation:', 'transition:',
    'flex', 'grid', 'align-items', 'justify-content', 'transform', 'transition'
  ];
  
  const hasCssSyntax = cssIndicators.some(indicator => cleanCode.includes(indicator));
  
  // Enhanced SCSS detection
  const scssFeatures = [
    /@[\w-]+/,           // SCSS variables
    /@mixin\s+\w+/,        // SCSS mixins
    /@include\s+\w+/,        // SCSS includes
    /@extend\s+\w+/,        // SCSS extends
    /\$[\w-]+\s*:/,         // SCSS interpolation
    /&[\w-]+\s*\{/,        // SCSS parent selector
    /@function\s+\w+\s*\(/,   // SCSS functions
    /@return\s+\w+/,          // SCSS returns
    /@if\s+\w+\s*\(/,          // SCSS conditionals
    /@for\s+\w+\s+/,          // SCSS loops
    /@while\s+\w+\s+/,         // SCSS loops
    /@each\s+\w+\s+/,         // SCSS each loops
    /@debug\s*\{/,            // SCSS debug
    /@warn\s*\{/,             // SCSS warnings
    /@error\s*\{/,            // SCSS errors
    /@at-root\s*\{/,          // SCSS at-root
    /@use\s+\w+\s*;/         // SCSS modules
  ];
  
  const hasScssFeatures = scssFeatures.some(feature => feature.test(cleanCode));
  
  if (hasCssSyntax) {
    return hasScssFeatures ? 'scss' : 'css';
  }

  // JavaScript detection - enhanced patterns
  const jsPatterns = [
    /\bfunction\s+\w+\s*\(/,
    /\bvar\s+\w+\s*=/,
    /\blet\s+\w+\s*=/,
    /\bconst\s+\w+\s*=/,
    /\bclass\s+\w+\s*\{/,
    /\b=>\s*\{/,
    /\breturn\s+/,
    /\bif\s*\(/,
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bdo\s*\{/,
    /\bswitch\s*\(/,
    /\btry\s*\{/,
    /\bcatch\s*\(/,
    /\bthrow\s+/,
    /\bconsole\./,
    /\bdocument\./,
    /\bwindow\./,
    /\belement\./,
    /\bevent\./,
    /\bArray\./,
    /\bObject\./,
    /\bString\./,
    /\bNumber\./,
    /\bBoolean\./,
    /\bPromise\./,
    /\basync\s+/,
    /\bawait\s+/,
    /\bimport\s+/,
    /\bexport\s+/
  ];

  if (jsPatterns.some(pattern => pattern.test(cleanCode))) {
    return 'javascript';
  }

  // Default to JavaScript if no specific pattern found
  return 'javascript';
}

export function getLanguageFromExtension(extension: string): Language | null {
  const extensionMap: Record<string, Language> = {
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
  
  return extensionMap[extension.toLowerCase()] || null;
}

export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || '';
}
