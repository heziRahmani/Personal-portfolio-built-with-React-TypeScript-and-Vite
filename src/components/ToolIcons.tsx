import Box from "@mui/material/Box";
import { homePageTools } from "../assets/Text";
import "../css/toolIcons.css";

// שורת האייקונים של הטכנולוגיות (C#, ASP.NET, React, MySQL).
// המטרה: אותם אייקונים מופיעים בשני מקומות בדף הבית, ולכן הם בקומפוננטה אחת.
// הרשימה עצמה נמצאת ב-homePageTools שב-Text.ts, כדי שאפשר יהיה להוסיף טכנולוגיה בלי לגעת בקוד הזה.
export function ToolIcons() {
  return (
    // span ולא div, כי האייקונים מופיעים בתוך שורת טקסט. dir='ltr' שומר על הסדר שלהם כמו באנגלית
    <Box component='span' className='toolIcons' dir='ltr'>
      {homePageTools.map((tool) => (
        <Box
          component='img'
          key={tool.name}
          src={tool.icon}
          alt={tool.name} // קוראי מסך מקריאים את שם הטכנולוגיה
          title={tool.name} // השם מופיע במעבר עכבר
        />
      ))}
    </Box>
  );
}
