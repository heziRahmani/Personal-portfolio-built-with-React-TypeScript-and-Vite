import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { projects } from "../Data/projects";
import { ProjectListItem } from "../components/ProjectListItem";
import "../css/portfolio.css";

// עמוד תיק העבודות: הכניסה לכל הפרויקטים.
// המטרה: להציג רשימה של כל הפרויקטים מ-projects.ts, עם תקציר קצר לכל אחד.
// לחיצה על פרויקט פותחת את העמוד שלו (ProjectPage), ושם מופיעים כל הפרטים.
export default function Portfolio() {
  return (
    <Box component='main' id='portfolioPage' dir='rtl' lang='he'>
      <Box component='header' id='portfolioHeader'>
        <Typography variant='h1' id='portfolioTitle'>
          תיק עבודות
        </Typography>
        <Typography variant='inherit' id='portfolioLead'>
          בחרו פרויקט כדי לראות את הצורך שממנו התחיל, מה המערכת עושה וסרטון הדגמה.
        </Typography>
      </Box>

      {/* כל פרויקט שתוסיף למערך ב-projects.ts יופיע כאן אוטומטית, לפי הסדר שלו במערך.
          ul כי זו רשימה, וקוראי מסך מקריאים כמה פרויקטים יש בה. ה-key הוא ה-id, שחייב להיות ייחודי */}
      <Box component='ul' id='projectList'>
        {projects.map((project) => (
          <ProjectListItem key={project.id} project={project} />
        ))}
      </Box>
    </Box>
  );
}
