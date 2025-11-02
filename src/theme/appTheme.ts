'use client';
import { createTheme } from '@mui/material/styles';

/**
 * Custom MUI theme for the application
 * Defines color palette, shape, and component styles
 * Default @mode is set to 'dark'
*/
const muiTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: '#e50914' },
        background: { default: '#121212', paper: '#1f1f1f' },
        text: { primary: '#ffffff' },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiCard: { styleOverrides: { root: { borderRadius: 16 } } },
    },
});

export default muiTheme;
