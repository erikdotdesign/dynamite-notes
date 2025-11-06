import TrishaSVG from "./TrishaSVG";
import LigerSVG from "./LigerSVG";
import UnicornSVG from "./UnicornSVG";
import { Doodle } from "./Page";

const { widget } = figma;
const { AutoLayout } = widget;

const PageDoodle = ({
  doodle
}: {
  doodle: Doodle;
}) => {
  switch(doodle) {
    case "liger":
      return (
        <AutoLayout
          positioning="absolute"
          overflow="visible"
          opacity={0.75}
          x={727}
          y={1155}>
          <LigerSVG />
        </AutoLayout>
      );
    case "trisha":
      return (
        <AutoLayout
          positioning="absolute"
          overflow="visible"
          opacity={0.75}
          x={769}
          y={1024}>
          <TrishaSVG />
        </AutoLayout>
      );
    case "unicorn":
      return (
        <AutoLayout
          positioning="absolute"
          overflow="visible"
          opacity={0.75}
          x={466}
          y={1215}>
          <UnicornSVG />
        </AutoLayout>
      );
    case "none":
    default:
      return null;
  }
};

export default PageDoodle;
