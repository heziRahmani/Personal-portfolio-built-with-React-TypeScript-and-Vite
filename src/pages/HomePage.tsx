import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Link } from "react-router";
import {
  homePageChips,
  homePageIntroductionHeb1,
  homePageIntroductionHeb2,
  homePageIntroductionHeb3,
  homePageIntroductionHeb4,
  homePageIntroductionHeb5,
  homePageIntroductionHeb6,
  homePageIntroductionHeb7,
  homePageIntroductionHeb8,
  homePageStats,
  profilePhoto,
} from "../assets/Text";
import { ToolIcons } from "../components/ToolIcons";
import "../css/homePage.css";

// דף הבית.
// המטרה: להציג מי אני ובמה אני עובד במסך אחד. כל הטקסטים נמצאים ב-Text.ts, כדי שאפשר יהיה לשנות אותם בלי לגעת בעיצוב.
// ה-id נשארו כמו שהיו, כי קובץ ה-CSS מעצב לפיהם.
function HomePage() {
  return (
    <Box id='homePageContainer'>
      {/* סימני הקוד ברקע. aria-hidden כי הם קישוט בלבד, וקוראי מסך לא צריכים להקריא אותם */}
      <Box id='homePageGlyphs' aria-hidden='true'>
        <Box component='span'>{"</>"}</Box>
        <Box component='span'>{"{ }"}</Box>
        <Box component='span'>#</Box>
        <Box component='span'>{"//"}</Box>
        <Box component='span'>=&gt;</Box>
      </Box>

      {/* <NavBar /> */}

      <Box component='main' id='homePageContainerItems'>
        <Box
          component='section'
          id='homePageLeftBoxIntroduction'
          dir='rtl'
          lang='he'>
          <Typography variant='h1' id='introductionTitle'>
            {homePageIntroductionHeb1}
            <Box component='span'>{homePageIntroductionHeb2}</Box>
          </Typography>
          <Typography variant='inherit' id='introductionLead'>
            {homePageIntroductionHeb3}
          </Typography>
          <Box id='introductionText'>
            <Typography variant='inherit'>
              {homePageIntroductionHeb5}
            </Typography>
            <Box component='ul'>
              <Box component='li'>{homePageIntroductionHeb6}</Box>
              <Box component='li'>
                {homePageIntroductionHeb7} {homePageIntroductionHeb8}
              </Box>
            </Box>
            <Typography variant='inherit'>
              {homePageIntroductionHeb4} <ToolIcons />
            </Typography>
          </Box>

          {/* component={Link}: הכפתורים נראים כמו כפתורי MUI, אבל מנווטים כמו הנב-בר, בלי טעינה מחדש.
              קודם היה href='#portfolio', ובגלל HashRouter הכתובת יצאה /#portfolio ולא /#/portfolio, כלומר עמוד 404. */}
          <Box id='introductionButtons'>
            <Button
              variant='contained'
              disableElevation
              className='heroButton heroButtonPrimary'
              component={Link}
              to='/portfolio'>
              Portfolio
            </Button>
            <Button
              variant='outlined'
              className='heroButton'
              component={Link}
              to='/code'>
              site code
            </Button>
            <Button
              variant='outlined'
              className='heroButton'
              component={Link}
              to='/connect'>
              Connect
            </Button>
          </Box>

          <Box component='ul' id='introductionStats'>
            {/* הנתונים מגיעים מ-Text.ts. key={stat.value} כי כל ערך שונה */}
            {homePageStats.map((stat) => (
              <Box component='li' key={stat.value}>
                <Typography variant='inherit' component='strong'>
                  {stat.value}
                </Typography>
                <Typography variant='inherit' component='span'>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          component='section'
          id='homePageRightBoxHero'
          aria-label='Hezi Rahmani'>
          <Box id='heroOrbit' aria-hidden='true' />
          <Box id='heroPhoto'>
            {/* אם הוגדרה תמונה ב-Text.ts מציגים אותה, ואם לא, את האותיות HR */}
            {profilePhoto ? (
              <Box
                component='img'
                src={profilePhoto}
                alt='HR – הלוגו של חזי רחמני'
              />
            ) : (
              <Box component='span' aria-hidden='true'>
                HR
              </Box>
            )}
          </Box>

          <Box component='ul' id='heroChips'>
            {homePageChips.map((chip) => (
              <Box component='li' key={chip}>
                {chip}
              </Box>
            ))}
          </Box>

          <Box id='heroCodeCard'>
            <Box id='heroCodeCardBar'>
              <Box component='i' />
              <Box component='i' />
              <Box component='i' />
              <Box component='span'>hezi-rahmani.html</Box>
            </Box>
            <Box id='heroCodeCardBody'>
              <Box>
                <Box component='b'>{"<h1>"}</Box>Hezi Rahmani
                <Box component='b'>{"</h1>"}</Box>
              </Box>
              <Box>
                <Box component='b'>{"<role>"}</Box>Full-stack developer
              </Box>
              <Box>
                <Box component='b'>{"<stack> "}</Box>
                <ToolIcons />
              </Box>
              <Box>
                <Box component='b'>{"<focus>"}</Box>B2B applications
              </Box>
              <Box id='heroCursor' aria-hidden='true' />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default HomePage;
