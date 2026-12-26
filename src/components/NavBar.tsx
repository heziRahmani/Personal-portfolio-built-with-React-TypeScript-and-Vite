import Box from "@mui/material/Box";
import "../css/navBar.css";
import { NavLink } from "react-router";

// סרגל הניווט שבראש כל עמוד.
// המטרה: שיופיע פעם אחת בכל האתר, ולכן הוא נמצא ב-App ולא בתוך כל עמוד.
// NavLink ולא <a>: הוא מחליף עמוד בלי לטעון את האתר מחדש, ומוסיף את המחלקה active לקישור של העמוד הנוכחי,
// וכך ה-CSS צובע אותו בתכלת.
export function NavBar() {
  return (
    <Box id='navBarContainer'>
      <Box id='nameAndLogoBox'>
        <Box id='logoBox'>
          <Box component='img' src='/logo-light.png' alt='HR logo' />
        </Box>
        <Box id='nameBox'>HEZI RAHMANI</Box>
      </Box>
      <Box id='optionsBox'>
        <NavLink to='/' id='navBarOption1'>
          HOME PAGE
        </NavLink>
        <NavLink to='/portfolio' id='navBarOption2'>
          PORTFOLIO
        </NavLink>
        <NavLink to='/code' id='navBarOption3'>
          CODE
        </NavLink>
        <NavLink to='/connect' id='navBarOption4'>
          CONNECT
        </NavLink>
      </Box>
    </Box>
  );
}
