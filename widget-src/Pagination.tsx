import PaginationSVG from "./PaginationSVG";

const { widget } = figma;
const { AutoLayout } = widget;

const Pagination = ({
  pageIndex,
  setPageIndex
}: {
  pageIndex: number;
  setPageIndex: (pageIndex: number) => void;
}) => {
  return (
    <AutoLayout
      width={884}
      height={272 + 6}
      overflow="visible">
      <AutoLayout
        positioning="absolute"
        overflow="visible"
        x={0}
        y={0}>
        <PaginationSVG />
      </AutoLayout>
      <AutoLayout
        direction="horizontal"
        width="fill-parent"
        height="fill-parent"
        padding={{
          left: 106
        }}>
        <AutoLayout
          direction="vertical"
          verticalAlignItems="center"
          horizontalAlignItems="center"
          width="fill-parent"
          height="fill-parent"
          padding={{
            horizontal: 16
          }}>
          
        </AutoLayout>
      </AutoLayout>
    </AutoLayout>
  );
};

export default Pagination;
