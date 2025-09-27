// src/components/CreateAccountButton.jsx
import * as React from 'react';
import { Button, CircularProgress } from '@mui/material';

export default function CreateAccountButton({
  children = 'Crear Cuenta',
  loading = false,
  disabled = false,
  fullWidth = true,
  onClick,
  size = 'medium', // 'small' | 'medium' | 'large'
  sx = {},
  ...props
}) {
  // alturas por tamaño (respetando tu Figma 60px en "large")
  const heights = { small: 48, medium: 56, large: 60 };

  return (
    <Button
      variant="contained"
      disableElevation
      fullWidth={fullWidth}
      disabled={disabled || loading}
      onClick={onClick}
      sx={{
        height: heights[size],
        borderRadius: '12px',
        bgcolor: '#6750A4',
        '&:hover': { bgcolor: '#5d479c' },
        textTransform: 'none',
        fontFamily: 'Roboto',
        fontSize: 20,
        fontWeight: 500,
        lineHeight: '20px',
        letterSpacing: '0.1px',
        boxShadow: '0 4px 14px 0 rgba(99,102,241,0.30)',
        ...sx,
      }}
      {...props}
    >
      {loading ? <CircularProgress size={22} color="inherit" /> : children}
    </Button>
  );
}
