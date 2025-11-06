import StarsSVG from "./StarsSVG";

const { widget } = figma;
const { AutoLayout } = widget;

const PageStars = () => {
  return (
    <AutoLayout
      positioning="absolute"
      overflow="visible"
      opacity={0.75}
      x={1080}
      y={38}>
      <StarsSVG />
    </AutoLayout>
  );
};

export default PageStars;
