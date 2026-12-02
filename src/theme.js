import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0B1F3A",
      light: "#1A3558",
      dark: "#061427",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#E8913A",
      light: "#F0A85C",
      dark: "#C97422",
      contrastText: "#0B1F3A",
    },
    background: {
      default: "#F7F8FA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1C2430",
      secondary: "#5B6573",
    },
    divider: "rgba(11, 31, 58, 0.08)",
  },
  typography: {
    fontFamily: '"Source Sans 3", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: '"Syne", "Helvetica Neue", Arial, sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: '"Syne", "Helvetica Neue", Arial, sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontFamily: '"Syne", "Helvetica Neue", Arial, sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.015em",
    },
    h4: {
      fontFamily: '"Syne", "Helvetica Neue", Arial, sans-serif',
      fontWeight: 650,
      letterSpacing: "-0.01em",
    },
    h5: {
      fontFamily: '"Syne", "Helvetica Neue", Arial, sans-serif',
      fontWeight: 650,
    },
    h6: {
      fontFamily: '"Syne", "Helvetica Neue", Arial, sans-serif',
      fontWeight: 600,
    },
    button: {
      fontFamily: '"Source Sans 3", "Helvetica Neue", Arial, sans-serif',
      fontWeight: 600,
      textTransform: "none",
      letterSpacing: "0.01em",
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          paddingInline: 20,
          paddingBlock: 10,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        containedSecondary: {
          color: "#0B1F3A",
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        ".slick-slide > div": {
          height: "100%",
        },
      },
    },
  },
});

export default theme;
