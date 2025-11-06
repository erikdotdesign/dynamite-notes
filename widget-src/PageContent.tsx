const { widget } = figma;
const { AutoLayout, Input } = widget;

const PageContent = ({
  content = "",
  onTextEditEnd
}: {
  content: string;
  onTextEditEnd: (title: string) => void;
}) => {
  return (
    <AutoLayout
      height="fill-parent"
      width="fill-parent"
      maxHeight={1432}
      overflow="hidden">
      <Input
        value={content}
        width="fill-parent"
        height="fill-parent"
        placeholder="Your notes go here, duh."
        onTextEditEnd={(e) => onTextEditEnd(e.characters)}
        fontSize={40}
        lineHeight={68}
        fontFamily="Fuzzy Bubbles"
        verticalAlignText="top"
        horizontalAlignText="left"
        inputBehavior="multiline"
        placeholderProps={{
          fill: "#000000BF",
          fontFamily: "Fuzzy Bubbles"
        }} />
    </AutoLayout>
  );
};

export default PageContent;
