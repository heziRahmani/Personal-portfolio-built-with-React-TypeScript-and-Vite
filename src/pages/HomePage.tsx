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
import { NavBar } from "../components/NavBar";
import { ToolIcons } from "../components/ToolIcons";
import "../css/homePage.css";

function HomePage() {
  return (
    <div id='homePageContainer'>
      <div id='homePageGlyphs' aria-hidden='true'>
        <span>{"</>"}</span>
        <span>{"{ }"}</span>
        <span>#</span>
        <span>{"//"}</span>
        <span>=&gt;</span>
      </div>

      <NavBar />

      <main id='homePageContainerItems'>
        <section id='homePageLeftBoxIntroduction' dir='rtl' lang='he'>
          <h1 id='introductionTitle'>
            {homePageIntroductionHeb1}
            <span>{homePageIntroductionHeb2}</span>
          </h1>
          <p id='introductionLead'>{homePageIntroductionHeb3}</p>
          <div id='introductionText'>
            <p>{homePageIntroductionHeb5}</p>
            <ul>
              <li>{homePageIntroductionHeb6}</li>
              <li>
                {homePageIntroductionHeb7} {homePageIntroductionHeb8}
              </li>
            </ul>
            <p>
              {homePageIntroductionHeb4} <ToolIcons />
            </p>
          </div>

          <div id='introductionButtons'>
            <a className='heroButton heroButtonPrimary' href='#portfolio'>
              Portfolio
            </a>
            <a className='heroButton' href='#code'>
              site code
            </a>
            <a className='heroButton' href='#connect'>
              Connect
            </a>
          </div>

          <ul id='introductionStats'>
            {homePageStats.map((stat) => (
              <li key={stat.value}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id='homePageRightBoxHero' aria-label='Hezi Rahmani'>
          <div id='heroOrbit' aria-hidden='true' />
          <div id='heroPhoto'>
            {profilePhoto ? (
              <img src={profilePhoto} alt='HR – הלוגו של חזי רחמני' />
            ) : (
              <span aria-hidden='true'>HR</span>
            )}
          </div>

          <ul id='heroChips'>
            {homePageChips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>

          <div id='heroCodeCard'>
            <div id='heroCodeCardBar'>
              <i />
              <i />
              <i />
              <span>hezi-rahmani.html</span>
            </div>
            <div id='heroCodeCardBody'>
              <div>
                <b>{"<h1>"}</b>Hezi Rahmani<b>{"</h1>"}</b>
              </div>
              <div>
                <b>{"<role>"}</b>Full-stack developer
              </div>
              <div>
                <b>{"<stack> "}</b>
                <ToolIcons />
              </div>
              <div>
                <b>{"<focus>"}</b>B2B applications
              </div>
              <div id='heroCursor' aria-hidden='true' />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
