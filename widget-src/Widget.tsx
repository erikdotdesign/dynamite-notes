import Page, { Page as PageType } from "./Page";
import useDynamitePropertyMenu from "./useDynamitePropertyMenu";

const { widget } = figma;
const { AutoLayout, useSyncedState } = widget;

const Widget = () => {
  const [pageIndex] = useSyncedState<number>("pageIndex", 0);
  const [pages, setPages] = useSyncedState<PageType[]>("pages", [{title: "", content: "", color: "#f8f8f8", doodle: "trisha"}]);

  useDynamitePropertyMenu({
    pages,
    pageIndex,
    setPages
  });

  return (
    <AutoLayout
      width="hug-contents"
      height="hug-contents"
      overflow="visible">
      <Page
        page={pages[pageIndex]}
        setPage={(newPage) => {
          setPages(
            pages.map((p, i) => {
              if (i === pageIndex) {
                return {
                  ...p,
                  ...newPage
                };
              } else {
                return p;
              }
            })
          )
        }} />
    </AutoLayout>
  );
};

widget.register(Widget);
