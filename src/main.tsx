import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { StyledEngineProvider, ThemeProvider } from "@mui/material/styles";
import "./index.css";
import App from "./App.tsx";
import { theme } from "./theme";
import { HashRouter } from "react-router";

// נקודת הכניסה של האתר: מחברת את React ל-<div id="root"> שב-index.html.
// הסימן ! אומר ל-TypeScript שהאלמנט בטוח קיים, כי הוא כתוב ב-index.html.
// הסדר של העטיפות חשוב: כל אחת נותנת שירות לכל מה שבתוכה.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* injectFirst: העיצוב של MUI נטען ראשון, כך שקובצי ה-CSS שלנו גוברים עליו */}
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        {/* ThemeProvider: הגדרות העיצוב מ-theme.ts חלות על כל רכיבי MUI */}
        {/* HashRouter: הכתובות נראות כמו /#/portfolio. כך האתר עובד ב-GitHub Pages, שלא יודע להפנות כתובות אחרות ל-index.html */}
        <HashRouter>
          <App />
        </HashRouter>
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>,
);
