import { Routes, Route } from "react-router";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import "./css/site.css";

import HomePage from "./pages/HomePage";
import Portfolio from "./pages/Portfolio";
import ProjectPage from "./pages/ProjectPage";
import Connect from "./pages/Connect";
import { NavBar } from "./components/NavBar";

// השלד של האתר.
// המטרה: לקבוע מה מופיע בכל עמוד (הרקע והנב-בר) ומה מתחלף לפי הכתובת (Routes).
// siteContainer עוטף הכול, כך שהרקע אחיד בכל העמודים.
function App() {
  return (
    <Box id='siteContainer'>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/portfolio' element={<Portfolio />} />
        {/* :slug הוא חלק משתנה בכתובת. /portfolio/photosorter פותח את הפרויקט שה-slug שלו photosorter */}
        <Route path='/portfolio/:slug' element={<ProjectPage />} />
        <Route path='/connect' element={<Connect />} />
        {/* path='*' תופס כל כתובת שלא הוגדרה למעלה */}
        <Route
          path='*'
          element={<Typography variant='h1'>404 - Page Not Found</Typography>}
        />

        {/* <HomePage />; */}
      </Routes>
    </Box>
  );
}

export default App;
