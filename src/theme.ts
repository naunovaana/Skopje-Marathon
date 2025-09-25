import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1E88E5",     // main blue – use for buttons, links, highlights
      light: "#6AB7FF",    // lighter blue – use for hover, cards, backgrounds
      dark: "#005CB2",     // dark blue – use for headers, emphasis
      contrastText: "#ffffff", // text on primary backgrounds
    },
    secondary: {
      main: "#90CAF9",     // soft blue – use for secondary buttons, badges
      light: "#C3FDFF",    // very light blue – backgrounds, subtle accents
      dark: "#42A5F5",     // slightly darker accent
      contrastText: "#000000",
    },
    background: {
      default: "#E3F2FD",  // main website background
      paper: "#F5F5F5",    // card / panel backgrounds
    },
    text: {
      primary: "#1A1A1A",  // main text
      secondary: "#555555", // secondary text
    },
  },
  typography: {
    fontFamily: "'Roboto', sans-serif",
  },
});

export default theme;
