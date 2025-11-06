import PageSVG from "./PageSVG";

const { widget } = figma;
const { AutoLayout } = widget;

const PageBackground = ({
  pageColor
}: {
  pageColor: string;
}) => {
  return (
    <AutoLayout
      positioning="absolute"
      overflow="visible"
      x={0}
      y={0}>
      <PageSVG pageColor={pageColor} />
    </AutoLayout>
  );
};

export default PageBackground;
