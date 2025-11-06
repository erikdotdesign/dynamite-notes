import PageDoodle from "./PageDoodle";
import PageStars from "./PageStars"
import PageBackground from "./PageBackground";
import PageTitle from "./PageTitle";
import PageContent from "./PageContent";

const { widget } = figma;
const { AutoLayout } = widget;

export type Doodle = "liger" | "trisha" | "unicorn" | "none";

export type Page = {
  title: string;
  content: string;
  color: string;
  doodle: Doodle;
}

const Page = ({
  page,
  setPage
}: {
  page: Page;
  setPage: (page: Page) => void;
}) => {
  return (
    <AutoLayout
      width={1280}
      height={1656}
      overflow="visible">
      <PageBackground
        pageColor={page.color} />
      <PageDoodle
        doodle={page.doodle} />
      <PageStars />
      <AutoLayout
        direction="vertical"
        width="fill-parent"
        height="fill-parent"
        padding={{
          left: 224
        }}>
        <AutoLayout
          direction="vertical"
          width="fill-parent"
          height="fill-parent"
          padding={{
            horizontal: 16
          }}>
          <PageTitle
            title={page.title}
            onTextEditEnd={(t) => {
              setPage({
                ...page,
                title: t
              })
            }} />
          <PageContent
            content={page.content}
            onTextEditEnd={(c) => {
              setPage({
                ...page,
                content: c
              })
            }} />
        </AutoLayout>
      </AutoLayout>
    </AutoLayout>
  );
};

export default Page;
