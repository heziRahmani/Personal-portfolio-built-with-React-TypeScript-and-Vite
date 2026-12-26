import { createTheme } from "@mui/material/styles";

// הגדרות שגורמות לרכיבי MUI להיראות כמו שאר האתר
export const theme = createTheme({
  typography: {
    fontFamily: '"Heebo", system-ui, "Segoe UI", sans-serif',
    button: {
      textTransform: "none", // MUI כותב כפתורים באותיות גדולות כברירת מחדל
      letterSpacing: "inherit",
    },
  },
});
