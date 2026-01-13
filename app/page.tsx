'use client';

import { useEffect } from 'react';
import { Box, Container, Typography, TextField, FormControlLabel, Checkbox, Paper, createTheme, ThemeProvider, Stack } from '@mui/material';
import { Tab, AddTabButton } from '../components/Tab';
import DynamicCodeEditor from '../components/DynamicCodeEditor';
import ErrorBoundary from '../components/ErrorBoundary';
import { useTabsStore } from '../lib/store/tabs-store';

const theme = createTheme({
  palette: {
    primary: {
      main: '#9333ea',
      light: '#a855f7',
      dark: '#7c3aed',
    },
    secondary: {
      main: '#6d28d9',
    },
  },
});

export default function Home() {
  const {
    tabs,
    activeTabId,
    addTab,
    closeTab,
    setActiveTab,
    updateTabCode,
    updateTabLanguage,
    updateSettings,
    settings
  } = useTabsStore();

  const activeTab = tabs.find(tab => tab.id === activeTabId);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('beautifierSettings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        updateSettings(parsed);
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    }
    
    // Create first tab
    addTab();
  }, []);

  // Save settings to localStorage when they change
  useEffect(() => {
    if (tabs.length > 0) { // Only save after initial load
      localStorage.setItem('beautifierSettings', JSON.stringify(settings));
    }
  }, [settings, tabs.length]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 't':
            e.preventDefault();
            addTab();
            break;
          case 'w':
            e.preventDefault();
            if (activeTabId) {
              closeTab(activeTabId);
            }
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTabId, tabs.length]);

  return (
    <ThemeProvider theme={theme}>
      <ErrorBoundary>
        <Box 
          sx={{
            minHeight: '100vh',
            height: '100vh',
            background: 'linear-gradient(135deg, #9333ea 0%, #7c3aed 50%, #6d28d9 100%)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}
        >
          <Container 
            maxWidth="xl" 
            sx={{ 
              px: 4, 
              py: 3,
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <Box textAlign="center" mb={4}>
              <Typography 
                variant="h3" 
                component="h1" 
                sx={{ fontWeight: 'bold' }}
                color="white" 
                mb={1}
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={2}
              >
                <Box component="span" sx={{ fontFamily: 'monospace' }}>{'</>'}</Box>
                Code Beautifier
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                JavaScript, JSON, React.js, HTML, CSS, SCSS, SASS kodlarınızı düzenleyin
              </Typography>
            </Box>

            {/* Main Content */}
            <Box component="main" sx={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, overflow: 'hidden' }}>
              {/* Tabs */}
              <Paper 
                elevation={8} 
                sx={{ 
                  borderRadius: 3,
                  overflow: 'hidden',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Tab Header */}
                <Box 
                  sx={{
                    background: 'linear-gradient(90deg, #9333ea 0%, #7c3aed 100%)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 1
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', px: 6, py: 0 }}>
                    {tabs.map((tab) => (
                      <Tab
                        key={tab.id}
                        id={tab.id}
                        title={tab.title}
                        isActive={tab.id === activeTabId}
                        onClick={() => setActiveTab(tab.id)}
                        onClose={() => closeTab(tab.id)}
                        isOnlyTab={tabs.length === 1}
                      />
                    ))}
                    <AddTabButton onClick={addTab} />
                  </Box>
                </Box>

                {/* Tab Content */}
                <Box sx={{ p: 4, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
                  {activeTab ? (
                    <DynamicCodeEditor
                      tabId={activeTab.id}
                      code={activeTab.code}
                      language={activeTab.language}
                      onLanguageChange={(language) => updateTabLanguage(activeTab.id, language)}
                      onCodeChange={(code) => updateTabCode(activeTab.id, code)}
                      settings={settings}
                    />
                  ) : (
                    <Box textAlign="center" py={12} color="text.secondary">
                      <Typography>Sekme seçin veya yeni sekme oluşturun</Typography>
                    </Box>
                  )}
                </Box>
              </Paper>

              {/* Settings */}
              <Paper elevation={4} sx={{ borderRadius: 3, p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }} mb={3} display="flex" alignItems="center" gap={1}>
                  ⚙️ Ayarlar
                </Typography>
                <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap" alignItems="center">
                  <TextField
                    id="indentSize"
                    label="Indent"
                    type="number"
                    size="small"
                    inputProps={{ min: 1, max: 8 }}
                    value={settings.indent_size}
                    onChange={(e) => updateSettings({ indent_size: parseInt(e.target.value) || 4 })}
                    sx={{ width: 80 }}
                  />
                  
                  <FormControlLabel
                    control={
                      <Checkbox
                        id="useTabs"
                        checked={settings.indent_with_tabs}
                        onChange={(e) => updateSettings({ indent_with_tabs: e.target.checked })}
                        color="primary"
                        size="small"
                      />
                    }
                    label="Tab"
                    sx={{ fontSize: '0.875rem' }}
                  />
                  
                  <TextField
                    id="maxPreserveNewlines"
                    label="Max Satır"
                    type="number"
                    size="small"
                    inputProps={{ min: 0, max: 10 }}
                    value={settings.max_preserve_newlines}
                    onChange={(e) => updateSettings({ max_preserve_newlines: parseInt(e.target.value) || 2 })}
                    sx={{ width: 90 }}
                  />
                  
                  <TextField
                    id="wrapLineLength"
                    label="Satır Uzunluğu"
                    type="number"
                    size="small"
                    inputProps={{ min: 40, max: 200 }}
                    value={settings.wrap_line_length}
                    onChange={(e) => updateSettings({ wrap_line_length: parseInt(e.target.value) || 120 })}
                    sx={{ width: 100 }}
                  />
                </Stack>
              </Paper>
            </Box>
          </Container>
        </Box>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
