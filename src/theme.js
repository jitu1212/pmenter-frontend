// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#1976d2",
        },
        secondary: {
            main: "#ff9800",
        },
    },
    typography: {
        fontFamily: "Roboto, sans-serif",
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                '.slick-slide > div': {
                    height: '100%',
                },
            },
        },
    },
});

export default theme;
