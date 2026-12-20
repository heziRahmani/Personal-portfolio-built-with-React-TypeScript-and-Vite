import "../css/navBar.css";

export function NavBar() {
  return (
    <div id='navBarContainer'>
      <div id='nameAndLogoBox'>
        <div id='logoBox'>
          <img src='/logo-light.png' alt='HR logo' />
        </div>
        <div id='nameBox'>HEZI RAHMANI</div>
      </div>
      <div id='optionsBox'>
        <div id='navBarOption1'>HOME PAGE</div>
        <div id='navBarOption2'>PORTFOLIO</div>
        <div id='navBarOption3'>CODE</div>
        <div id='navBarOption4'>CONNECT</div>
      </div>
    </div>
  );
}
