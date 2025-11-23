import { createTheme } from "@mui/material";

const theme = createTheme({
  typography: {
    h1: {
      fontFamily: '"Roboto Slab", serif', // your custom font
      fontWeight: 600,
      fontSize: "2.0rem",
      color: "#1A202C", // custom color
    },
    h2: {
      fontFamily: '"Roboto Slab", serif',
      fontWeight: 500,
      fontSize: "1.5rem",
      color: "#2D3748",
    },
    h3: {
      fontFamily: '"Roboto Slab", serif',
      fontWeight: 400,
      fontSize: "1.0rem",
      color: "#4A5568",
    },
    // You can add more overrides here...
  },
});

export default theme;
