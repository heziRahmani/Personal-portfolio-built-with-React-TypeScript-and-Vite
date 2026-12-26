import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
// הטיפוס נקרא גם הוא Project, ולכן מייבאים אותו בשם אחר כדי שלא יתנגש עם שם הקומפוננטה
import type { Project as ProjectData } from "../types/interface";
import { toParagraphs } from "../helpers/textUtils";
import VideoPlayer from "./VideoPlayer";
import "../css/portfolio.css";

// התרגום של category לטקסט שמוצג באתר
const categoryLabels: Record<ProjectData["category"], string> = {
  personal: "פרויקט אישי",
  professional: "פרויקט מקצועי",
};

// ה-props של הקומפוננטה: פרויקט אחד מתוך המערך שב-projects.ts
type ProjectProps = {
  project: ProjectData;
};

// קומפוננטה של פרויקט יחיד, עם כל הפרטים. מוצגת בעמוד של הפרויקט (ProjectPage).
// המטרה: שכל הפרויקטים ייראו אותו דבר, ושכדי להוסיף פרויקט יספיק להוסיף נתונים ל-projects.ts בלי לגעת בעיצוב.
// היא מקבלת פרויקט אחד ב-props ומחזירה את הכרטיס שלו.
export function Project({ project }: ProjectProps) {
  // demoVideo אינו שדה חובה. שומרים אותו במשתנה כדי לבדוק פעם אחת אם יש סרטון, ולהשתמש בתשובה בשני מקומות:
  // בעמודת הסרטון, ובבחירת הפריסה (בלי סרטון אין עמודה ריקה, והשם והצורך מתרחבים לכל הרוחב).
  const demoVideo = project.links.demoVideo;

  return (
    // משתמשים ב-className ולא ב-id, כי כל פרויקט בדף חוזר על אותו מבנה, ו-id חייב להיות ייחודי
    <Box component='article' className='portfolioProject'>
      {/* חלק עליון */}
      <Box
        className={
          demoVideo
            ? "portfolioProjectTop"
            : "portfolioProjectTop portfolioProjectTopNoVideo"
        }>
        {/* חלק ימני: שם המוצר */}
        <Box className='portfolioProjectName'>
          {/* component='h1': זו הכותרת הראשית של עמוד הפרויקט. העיצוב מגיע מה-className */}
          <Typography
            variant='h2'
            component='h1'
            className='portfolioProjectTitle'>
            {project.title}
          </Typography>
          <Typography variant='inherit' className='portfolioProjectSubtitle'>
            {project.subtitle}
          </Typography>
          <Box className='portfolioProjectMeta'>
            <Chip label={categoryLabels[project.category]} />
            <Chip label={project.projectType} />
            <Chip label={project.year} />
          </Box>
          {/* map הופך כל פסקה לאלמנט. הפסקה עצמה משמשת כ-key, כי אין לה id ושתי פסקאות זהות לא צפויות */}
          {toParagraphs(project.shortDescription).map((paragraph) => (
            <Typography variant='inherit' key={paragraph}>
              {paragraph}
            </Typography>
          ))}
          {/* dir='ltr' כדי ששמות באנגלית כמו C# ו-ASP.NET לא יתהפכו בתוך הדף העברי */}
          <Box className='portfolioProjectTech' dir='ltr'>
            {project.technologies.map((technology) => (
              <Chip key={technology} label={technology} />
            ))}
          </Box>
        </Box>

        {/* חלק אמצעי: הסבר על הצורך */}
        <Box className='portfolioProjectNeed'>
          <Typography variant='h3' className='portfolioSectionTitle'>
            הצורך
          </Typography>
          {toParagraphs(project.challenge).map((paragraph) => (
            <Typography variant='inherit' key={paragraph}>
              {paragraph}
            </Typography>
          ))}
        </Box>

        {/* חלק שמאלי: סרטון */}
        {/* demoVideo הוא string | undefined, ו-VideoPlayer דורש string.
            בתוך ה-&& הטיפוס הוא string, ובלי סרטון העמודה כולה לא נוצרת. */}
        {demoVideo && (
          <Box className='portfolioProjectVideo'>
            <VideoPlayer
              videoUrl={demoVideo}
              title={project.title}
              // coverImage יכול להיות מחרוזת ריקה. || undefined הופך אותה ל"אין תמונה", ואז הנגן מציג פריים מהסרטון
              poster={project.coverImage || undefined}
            />
          </Box>
        )}
      </Box>

      {/* חלק תחתון: היכולות של המערכת */}
      {/* בפרויקט בלי יכולות לא מציגים כותרת ריקה */}
      {project.features.length > 0 && (
        <Box className='portfolioProjectBottom'>
          <Typography variant='h3' className='portfolioSectionTitle'>
            מה המערכת עושה
          </Typography>
          <Box component='ul' className='portfolioFeatures'>
            {project.features.map((feature) => (
              <Box component='li' key={feature.title}>
                <Typography variant='inherit' component='strong'>
                  {feature.title}
                </Typography>
                <Typography variant='inherit'>
                  {/* התיאור קצר, ולכן מחברים את כל הפסקאות שלו לשורה אחת */}
                  {toParagraphs(feature.description).join(" ")}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
