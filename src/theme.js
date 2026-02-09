import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#1565c0', // Royal Blue
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#9c27b0', // Purple accent
        },
        background: {
            default: '#f0f2f5', // Light gray background common in social apps
            paper: '#ffffff',
        },
    },
    typography: {
        fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
        h4: {
            fontWeight: 700,
            color: '#1565c0',
        }
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#1565c0', // Solid blue header
                }
            }
        }
    }
});

export default theme;
