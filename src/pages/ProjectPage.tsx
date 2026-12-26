import { useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Link, useParams } from "react-router";
import { projects } from "../Data/projects";
import { Project } from "../components/Project";
import "../css/portfolio.css";

// העמוד של פרויקט אחד, בכתובת /portfolio/<slug>.
// המטרה: עמוד אחד שמתאים לכל הפרויקטים. הוא קורא את ה-slug מהכתובת, מוצא את הפרויקט ב-projects.ts
// ומציג אותו עם הקומפוננטה Project. כך לא צריך ליצור עמוד חדש לכל פרויקט שמוסיפים.
export default function ProjectPage() {
  // useParams מחזיר את החלקים המשתנים בכתובת. השם slug מוגדר ב-App: path='/portfolio/:slug'
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  // במעבר מהרשימה, הדפדפן נשאר באותו מקום בגלילה. כאן מחזירים לראש העמוד בכל פעם שה-slug משתנה
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <Box component='main' id='portfolioPage' dir='rtl' lang='he'>
      <Link to='/portfolio' id='projectBackLink'>
        חזרה לתיק העבודות
      </Link>

      {/* אם אין פרויקט עם ה-slug הזה (למשל כתובת עם שגיאת כתיב), מסבירים מה קרה במקום להציג עמוד ריק */}
      {project ? (
        <Project project={project} />
      ) : (
        <Box id='projectNotFound'>
          <Typography variant='h1' id='portfolioTitle'>
            הפרויקט לא נמצא
          </Typography>
          <Typography variant='inherit' id='portfolioLead'>
            אין פרויקט בכתובת הזאת. אפשר לבחור פרויקט מהרשימה בתיק העבודות.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
