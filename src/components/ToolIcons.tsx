import { homePageTools } from "../assets/Text";
import "../css/toolIcons.css";

export function ToolIcons() {
  return (
    <span className='toolIcons' dir='ltr'>
      {homePageTools.map((tool) => (
        <img key={tool.name} src={tool.icon} alt={tool.name} title={tool.name} />
      ))}
    </span>
  );
}
