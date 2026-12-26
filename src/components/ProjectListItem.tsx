import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { Link } from "react-router";
import type { Project as ProjectData } from "../types/interface";
import { toParagraphs } from "../helpers/textUtils";
import "../css/projectList.css";

// התרגום של category לטקסט שמוצג באתר
const categoryLabels: Record<ProjectData["category"], string> = {
  personal: "פרויקט אישי",
  professional: "פרויקט מקצועי",
};

type ProjectListItemProps = {
  project: ProjectData;
};

// שורה אחת ברשימת הפרויקטים בעמוד ה-Portfolio.
// המטרה: לתת תקציר קצר של הפרויקט, כדי שאפשר יהיה לעבור על כל הפרויקטים מהר ולבחור אחד.
// כל הפרטים (הצורך, היכולות והסרטון בגודל מלא) מופיעים רק בעמוד של הפרויקט, אחרי לחיצה.
export function ProjectListItem({ project }: ProjectListItemProps) {
  // מהתיאור הקצר מציגים רק את הפסקה הראשונה, כדי שכל השורות ברשימה יהיו באורך דומה
  const [firstParagraph] = toParagraphs(project.shortDescription);

  return (
    <Box component='li' className='projectListItem'>
      {/* כל השורה היא קישור אחד, כך שאפשר ללחוץ בכל מקום בה.
          הכתובת בנויה מה-slug, למשל /portfolio/photosorter, כי הוא קריא יותר ממספר */}
      <Link to={`/portfolio/${project.slug}`} className='projectListLink'>
        <Box className='projectListText'>
          <Typography variant='h2' className='projectListTitle'>
            {project.title}
          </Typography>
          <Typography variant='inherit' className='projectListSubtitle'>
            {project.subtitle}
          </Typography>
          <Box className='projectListMeta'>
            <Chip label={categoryLabels[project.category]} />
            <Chip label={project.projectType} />
            <Chip label={project.year} />
          </Box>
          {firstParagraph && (
            <Typography variant='inherit' className='projectListSummary'>
              {firstParagraph}
            </Typography>
          )}
          {/* dir='ltr' כדי ששמות באנגלית כמו C# ו-ASP.NET לא יתהפכו בתוך הדף העברי */}
          <Box className='projectListTech' dir='ltr'>
            {project.technologies.map((technology) => (
              <Chip key={technology} label={technology} />
            ))}
          </Box>
          <Box component='span' className='projectListMore'>
            לפרטי הפרויקט
          </Box>
        </Box>

        {/* תמונה קטנה של הפרויקט. aria-hidden כי היא קישוט, והשם כבר כתוב בטקסט */}
        <Box className='projectListThumb' aria-hidden='true'>
          {project.coverImage ? (
            <Box component='img' src={project.coverImage} alt='' />
          ) : project.links.demoVideo ? (
            // בלי תמונה: פריים מהשנייה הראשונה של הסרטון. preload='metadata' טוען רק את תחילת הקובץ
            <Box
              component='video'
              src={`${project.links.demoVideo}#t=1`}
              preload='metadata'
              muted
              playsInline
            />
          ) : (
            // בלי תמונה ובלי סרטון: האות הראשונה של שם הפרויקט
            <Box component='span'>{project.title.charAt(0)}</Box>
          )}
        </Box>
      </Link>
    </Box>
  );
}
