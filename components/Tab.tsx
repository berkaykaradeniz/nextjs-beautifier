'use client';

import { Box, IconButton, Button } from '@mui/material';
import { Close, Add } from '@mui/icons-material';

interface TabProps {
  id: number;
  title: string;
  isActive: boolean;
  onClick: () => void;
  onClose: () => void;
  isOnlyTab: boolean;
}

export function Tab({ id, title, isActive, onClick, onClose, isOnlyTab }: TabProps) {
  return (
    <Button
      onClick={onClick}
      variant={isActive ? 'contained' : 'text'}
      color="inherit"
      sx={{
        color: isActive ? 'white' : 'rgba(255, 255, 255, 0.7)',
        backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
        borderRadius: 0,
        borderBottom: isActive ? '2px solid white' : '2px solid transparent',
        textTransform: 'none',
        px: 2,
        py: 1,
        mx: 0,
        minWidth: 'auto',
        '&:hover': {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          color: 'white'
        }
      }}
    >
      <span>{title}</span>
      {!isOnlyTab && (
        <Box
          component="span"
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }
          }}
          sx={{
            ml: 1,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 24,
            height: 24,
            borderRadius: 1,
            cursor: 'pointer',
            color: 'inherit',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)'
            }
          }}
        >
          <Close fontSize="small" />
        </Box>
      )}
    </Button>
  );
}

interface AddTabButtonProps {
  onClick: () => void;
}

export function AddTabButton({ onClick }: AddTabButtonProps) {
  return (
    <IconButton
      onClick={onClick}
      sx={{
        color: 'rgba(255, 255, 255, 0.8)',
        '&:hover': {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          color: 'white'
        }
      }}
    >
      <Add />
    </IconButton>
  );
}
