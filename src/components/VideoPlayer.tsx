import { useState } from "react";

import {
  ButtonBase,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  CardMedia,
  Box,
} from "@mui/material";
import "../css/videoPlayer.css";

// ה-props של הנגן
interface VideoPlayerProps {
  videoUrl: string; // הנתיב לסרטון, מתיקיית public. למשל "/videos/PhotoSorter.mp4"
  title: string; // שם הפרויקט, מוצג בראש החלון ומוקרא לקוראי מסך
  poster?: string; // תמונה מקדימה. לא חובה: בלעדיה מוצג פריים מהסרטון
}

// נגן סרטון הדגמה.
// המטרה: שהסרטון לא יתפוס מקום ולא ייטען עם הדף. בדף מוצגת רק תמונה קטנה עם כפתור,
// והסרטון עצמו נפתח בחלון גדול רק כשלוחצים עליו.
function VideoPlayer({ videoUrl, title, poster }: VideoPlayerProps) {
  // האם החלון פתוח. useState גורם ל-React לצייר את הקומפוננטה מחדש בכל פעם שהערך משתנה
  const [open, setOpen] = useState<boolean>(false);

  // פותחת את החלון. נקראת בלחיצה על התמונה המקדימה
  const handleOpen = () => {
    setOpen(true);
  };

  // סוגרת את החלון. נקראת מכפתור ה-✕, מלחיצה מחוץ לחלון ומ-Esc
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      {/* תמונה מקדימה של הסרטון עם כפתור ניגון. לחיצה פותחת את הנגן בחלון */}
      <ButtonBase
        className='videoPlayerTrigger'
        onClick={handleOpen}
        aria-label={`צפייה בסרטון ההדגמה של ${title}`}>
        {poster ? (
          <Box component='img' src={poster} alt='' />
        ) : (
          // בלי תמונה מקדימה: מציגים פריים מהשנייה הראשונה של הסרטון.
          // preload='metadata' טוען רק את תחילת הקובץ, לא את כל הסרטון.
          <CardMedia
            component='video'
            src={`${videoUrl}#t=1`}
            preload='metadata'
            muted
            playsInline
            tabIndex={-1}
            aria-hidden='true'
          />
        )}
        {/* כפתור הניגון בפינה התחתונה, כדי לא להסתיר את התמונה */}
        <Box component='span' className='videoPlayerAction'>
          <Box component='span' className='videoPlayerPlay' aria-hidden='true' />
          צפייה בהדגמה
        </Box>
      </ButtonBase>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth='lg'
        fullWidth
        slotProps={{
          paper: { className: "videoDialogPaper" },
          backdrop: { className: "videoDialogBackdrop" },
        }}>
        <DialogTitle component='div' className='videoDialogTitle'>
          {title}

          <IconButton
            onClick={handleClose}
            aria-label='סגירה'
            className='videoDialogClose'>
            ✕
          </IconButton>
        </DialogTitle>

        <DialogContent className='videoDialogContent'>
          {/* הסרטון נוצר רק כשהחלון פתוח. כך הוא לא נטען מראש, והסגירה עוצרת את הניגון כי האלמנט נמחק */}
          {open && (
            <CardMedia
              component='video'
              src={videoUrl}
              poster={poster}
              controls
              autoPlay
              playsInline
              preload='metadata'
              className='videoDialogVideo'
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default VideoPlayer;
