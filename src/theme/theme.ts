import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    border: {
      main: string;
      subtle: string;
    };
  }
  interface PaletteOptions {
    border?: {
      main?: string;
      subtle?: string;
    };
  }
}

// Light theme definition
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2563EB', // Cobalt Blue
      light: '#60A5FA',
      dark: '#1D4ED8',
    },
    secondary: {
      main: '#7C3AED', // Violet/Purple
      light: '#A78BFA',
      dark: '#5B21B6',
    },
    success: {
      main: '#16A34A',
      light: '#4ADE80',
      dark: '#15803D',
    },
    warning: {
      main: '#F59E0B',
      light: '#FCD34D',
      dark: '#B45309',
    },
    error: {
      main: '#DC2626',
      light: '#F87171',
      dark: '#991B1B',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F8FAFC',
    },
    text: {
      primary: '#0F172A',
      secondary: '#475569',
      disabled: '#94A3B8',
    },
    border: {
      main: '#E2E8F0',
      subtle: '#F1F5F9',
    },
  },
  typography: {
    fontFamily: '"Inter", "sans-serif"',
    h1: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 700,
      fontSize: '2.5rem',
    },
    h2: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 700,
      fontSize: '2rem',
    },
    h3: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 700,
      fontSize: '1.75rem',
    },
    h4: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h5: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 600,
      fontSize: '1.25rem',
    },
    h6: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 600,
      fontSize: '1rem',
    },
    body1: {
      fontFamily: '"Inter", "sans-serif"',
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontFamily: '"Inter", "sans-serif"',
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    caption: {
      fontFamily: '"Inter", "sans-serif"',
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
    button: {
      fontFamily: '"Inter", "sans-serif"',
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          fontWeight: 600,
          padding: '8px 16px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        },
      },
    },
  },
});

// Dark theme definition
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3B82F6', // Royal Blue
      light: '#60A5FA',
      dark: '#2563EB',
    },
    secondary: {
      main: '#8B5CF6', // Indigo Accent
      light: '#A78BFA',
      dark: '#7C3AED',
    },
    success: {
      main: '#22C55E',
      light: '#4ADE80',
      dark: '#16A34A',
    },
    warning: {
      main: '#FBBF24',
      light: '#FCD34D',
      dark: '#D97706',
    },
    error: {
      main: '#EF4444',
      light: '#F87171',
      dark: '#DC2626',
    },
    background: {
      default: '#0F172A',
      paper: '#1E293B',
    },
    text: {
      primary: '#F8FAFC',
      secondary: '#94A3B8',
      disabled: '#64748B',
    },
    border: {
      main: '#334155',
      subtle: '#1E293B',
    },
  },
  typography: {
    fontFamily: '"Inter", "sans-serif"',
    h1: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 700,
      fontSize: '2.5rem',
    },
    h2: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 700,
      fontSize: '2rem',
    },
    h3: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 700,
      fontSize: '1.75rem',
    },
    h4: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h5: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 600,
      fontSize: '1.25rem',
    },
    h6: {
      fontFamily: '"Poppins", "sans-serif"',
      fontWeight: 600,
      fontSize: '1rem',
    },
    body1: {
      fontFamily: '"Inter", "sans-serif"',
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontFamily: '"Inter", "sans-serif"',
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    caption: {
      fontFamily: '"Inter", "sans-serif"',
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
    button: {
      fontFamily: '"Inter", "sans-serif"',
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          fontWeight: 600,
          padding: '8px 16px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          backgroundImage: 'none',
          backgroundColor: '#1E293B',
          border: '1px solid #334155',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});
