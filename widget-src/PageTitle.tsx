const { widget } = figma;
const { AutoLayout, Input } = widget;

const PageTitle = ({
  title = "",
  onTextEditEnd
}: {
  title: string;
  onTextEditEnd: (title: string) => void;
}) => {
  return (
    <AutoLayout
      height={224}
      width="fill-parent"
      maxHeight={224}
      overflow="hidden"
      verticalAlignItems="center">
      <Input
        value={title}
        width="fill-parent"
        placeholder="Add a title...gosh!"
        onTextEditEnd={(e) => onTextEditEnd(e.characters)}
        fontSize={72}
        lineHeight={88}
        fontFamily="Rubik Doodle Shadow"
        verticalAlignText="center"
        horizontalAlignText="left"
        inputBehavior="multiline"
        placeholderProps={{
          fill: "#000000D9",
          fontFamily: "Rubik Doodle Shadow",
        }} />
    </AutoLayout>
  );
};

export default PageTitle;
