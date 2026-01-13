'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Box, 
  Paper, 
  Typography, 
  TextField, 
  Button, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  Alert, 
  IconButton,
  Stack,
} from '@mui/material';
import { 
  AutoFixHigh, 
  Clear, 
  ContentCopy, 
  Upload, 
  Download 
} from '@mui/icons-material';
import { BeautifyService } from '../lib/services/beautify';
import { Language, BeautifyOptions } from '../lib/types';
import { detectLanguage } from '../lib/utils/language-detection';


interface CodeEditorProps {
  tabId: number;
  code: string;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onCodeChange: (code: string) => void;
  settings: BeautifyOptions;
}

export function CodeEditor({ tabId, code: initialCode, language, onLanguageChange, onCodeChange, settings }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [detectedLanguage, setDetectedLanguage] = useState<Language | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isAutoBeautifyingRef = useRef(false);
  const beautifyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCodeChangeRef = useRef(onCodeChange);
  const onLanguageChangeRef = useRef(onLanguageChange);

  // Update code when tab changes (avoid resync on every parent code update)
  useEffect(() => {
    setCode(initialCode);
    setDetectedLanguage(null);
    isAutoBeautifyingRef.current = false;
  }, [tabId]);

  useEffect(() => {
    onCodeChangeRef.current = onCodeChange;
  }, [onCodeChange]);

  useEffect(() => {
    onLanguageChangeRef.current = onLanguageChange;
  }, [onLanguageChange]);

  const normalizeIncomingText = useCallback((raw: string) => {
    let s = raw;
    // Trim and remove wrapping quotes if the whole payload is a JSON string
    s = s.trim();
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      s = s.slice(1, -1);
    }
    // Convert escaped quotes/backslashes frequently seen in pasted JSON logs
    // Example: \"status\": -> "status": -> " is not desired in raw JSON => make it "
    s = s.replace(/\\"/g, '"');
    s = s.replace(/\\\//g, '/');
    // If it still looks like JSON with lots of \n etc, attempt JSON.parse on quoted version
    return s;
  }, []);

  const scheduleAutoBeautify = useCallback((nextCode: string) => {
    if (beautifyTimerRef.current) {
      clearTimeout(beautifyTimerRef.current);
    }
    beautifyTimerRef.current = setTimeout(() => {
      if (!nextCode.trim() || isAutoBeautifyingRef.current) return;
      void handleAutoBeautify(nextCode);
    }, 700);
  }, []);

  // Only schedule auto-beautify when user stops typing; do NOT call parent from effect
  useEffect(() => {
    scheduleAutoBeautify(code);
  }, [code, scheduleAutoBeautify]);

  useEffect(() => {
    return () => {
      if (beautifyTimerRef.current) {
        clearTimeout(beautifyTimerRef.current);
      }
    };
  }, []);

  const handleAutoBeautify = async (source: string) => {
    try {
      let cleanCode = normalizeIncomingText(source);
      
      // Auto-detect language if "auto" is selected (do NOT push to parent to avoid loops)
      const targetLanguage = language === 'auto' ? detectLanguage(cleanCode) : language;
      if (language === 'auto' && detectedLanguage !== targetLanguage) {
        setDetectedLanguage(targetLanguage);
      }

      const beautified = BeautifyService.getInstance().beautifyCode(cleanCode, targetLanguage, settings);
      
      // Only update if beautified code is different and not already auto-beautifying
      if (beautified !== source && !isAutoBeautifyingRef.current) {
        isAutoBeautifyingRef.current = true; // Set flag to prevent infinite loop
        setCode(beautified);
        queueMicrotask(() => onCodeChangeRef.current(beautified));
        setTimeout(() => {
          isAutoBeautifyingRef.current = false;
        }, 0);
      }
    } catch (error) {
      // Don't show error for auto-beautify, just continue with original code
    }
  };

  const handleBeautify = async () => {
    if (!code.trim()) {
      showMessage('Lütfen düzenlenecek kod girin!', 'error');
      return;
    }

    setIsLoading(true);
    
    try {
      let cleanCode = normalizeIncomingText(code);
      
      const targetLanguage = language === 'auto' ? detectLanguage(cleanCode) : language;
      if (language === 'auto') {
        setDetectedLanguage(targetLanguage);
      }

      const beautified = BeautifyService.getInstance().beautifyCode(cleanCode, targetLanguage, settings);
      setCode(beautified);
      queueMicrotask(() => onCodeChangeRef.current(beautified));
      showMessage('Kod başarıyla düzenlendi!', 'success');
    } catch (error) {
      showMessage(`Hata: ${error instanceof Error ? error.message : 'Bilinmeyen hata'}`, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const showMessage = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleClear = () => {
    setCode('');
    setDetectedLanguage(null);
    showMessage('Temizlendi!', 'success');
  };

  const handleCopy = async () => {
    if (!code) {
      showMessage('Kopyalanacak kod yok!', 'error');
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      showMessage('Kod panoya kopyalandı!', 'success');
    } catch (error) {
      showMessage('Kopyalama başarısız!', 'error');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setCode(content);
      
      // Auto-detect language from file extension
      const extension = file.name.split('.').pop()?.toLowerCase();
      const languageMap: Record<string, Language> = {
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
      
      if (extension && languageMap[extension]) {
        onLanguageChange(languageMap[extension]);
      }
      
      showMessage(`${file.name} yüklendi!`, 'success');
    };
    
    reader.readAsText(file);
  };

  const handleDownload = () => {
    if (!code) {
      showMessage('İndirilecek kod yok!', 'error');
      return;
    }

    const targetLanguage = language === 'auto' ? (detectedLanguage || 'javascript') : language;
    const extensions: Record<Language, string> = {
      'auto': 'txt',
      'javascript': 'js',
      'json': 'json',
      'html': 'html',
      'css': 'css',
      'scss': 'scss'
    };
    
    const extension = extensions[targetLanguage] || 'txt';
    const filename = `beautified.${extension}`;
    
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showMessage(`${filename} indirildi!`, 'success');
  };

  return (
    <Paper 
      elevation={3} 
      sx={{ 
        p: 4, 
        borderRadius: 3,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0
      }}
    >
      <Box mb={4}>
        <Typography variant="h5" sx={{ fontWeight: 600 }} color="text.primary" mb={1}>
          Kod Düzenleyici
        </Typography>
        <Typography variant="body2" color="text.secondary">
          JavaScript, JSON, HTML, CSS, SCSS kodlarınızı düzenleyin
        </Typography>
      </Box>

      <Stack direction="row" spacing={3} alignItems="center" justifyContent="space-between">
        <Box>
          <FormControl size="small">
            <InputLabel id={`language-label-${tabId}`}>Dil Seçin</InputLabel>
            <Select
              labelId={`language-label-${tabId}`}
              id={`language-${tabId}`}
              value={language}
              label="Dil Seçin"
              onChange={(e) => onLanguageChangeRef.current(e.target.value as Language)}
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="auto">Otomatik Tespit</MenuItem>
              <MenuItem value="javascript">JavaScript</MenuItem>
              <MenuItem value="json">JSON</MenuItem>
              <MenuItem value="html">HTML</MenuItem>
              <MenuItem value="css">CSS</MenuItem>
              <MenuItem value="scss">SCSS/SASS</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            onClick={handleBeautify}
            disabled={isLoading}
            startIcon={<AutoFixHigh />}
            sx={{
              background: 'linear-gradient(45deg, #9333ea 0%, #7c3aed 100%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #7c3aed 0%, #6d28d9 100%)'
              }
            }}
          >
            {isLoading ? 'İşleniyor...' : 'Beautify'}
          </Button>
          
          <Button
            variant="outlined"
            onClick={handleClear}
            startIcon={<Clear />}
          >
            Temizle
          </Button>
          
          <Button
            variant="outlined"
            onClick={handleCopy}
            startIcon={<ContentCopy />}
          >
            Kopyala
          </Button>
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            onClick={() => fileInputRef.current?.click()}
            startIcon={<Upload />}
          >
            Dosya Yükle
          </Button>
          
          <Button
            variant="outlined"
            onClick={handleDownload}
            startIcon={<Download />}
          >
            İndir
          </Button>
        </Stack>
      </Stack>

      {/* Message */}
      {message && (
        <Alert 
          severity={message.type} 
          sx={{ mt: 3 }}
        >
          {message.text}
        </Alert>
      )}

      {/* Editor */}
      <Paper 
        variant="outlined" 
        sx={{ 
          mt: 3, 
          borderRadius: 2,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0
        }}
      >
        <Box 
          sx={{
            backgroundColor: 'grey.50',
            px: 3,
            py: 2,
            borderBottom: 1,
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 500 }} color="text.secondary">
            Kod Düzenleyici
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {code.length} karakter
          </Typography>
        </Box>
        <TextField
          inputRef={textareaRef}
          multiline
          fullWidth
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Kodunuzu buraya yapıştırın veya dosya yükleyin..."
          variant="filled"
          sx={{
            flex: 1,
            '& .MuiFilledInput-root': {
              backgroundColor: 'grey.50',
              height: '100%',
              alignItems: 'stretch',
              '&:hover': {
                backgroundColor: 'background.paper'
              },
              '&.Mui-focused': {
                backgroundColor: 'background.paper'
              }
            },
            '& .MuiFilledInput-input': {
              overflowY: 'auto !important',
              height: '100% !important'
            }
          }}
        />
      </Paper>
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".js,.jsx,.ts,.tsx,.json,.html,.htm,.css,.scss,.sass"
        onChange={handleFileUpload}
        style={{ display: 'none' }}
      />
    </Paper>
  );
}
