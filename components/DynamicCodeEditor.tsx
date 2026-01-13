'use client';

import dynamic from 'next/dynamic';
import { CircularProgress, Box } from '@mui/material';

const CodeEditor = dynamic(
  () => import('./CodeEditor').then(mod => ({ default: mod.CodeEditor })),
  {
    loading: () => (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        height="400px"
      >
        <CircularProgress />
      </Box>
    ),
    ssr: false
  }
);

export default CodeEditor;
