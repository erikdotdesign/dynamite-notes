import Page from "./Page";

const { widget } = figma;
const { AutoLayout, useSyncedState, usePropertyMenu } = widget;

const BACKGROUND_COLORS = [{color: "#f8f8f8", name: "White"}, {color: "#D7E3FC", name: "Blue"}, {color: "#FEDCDC", name: "Red"}, {color: "#FCFCA6", name: "Yellow"}, {color: "#D8F3DC", name: "Green"}];
const DOODLES = [{name: "Liger", value: "liger"}, {name: "Trisha", value: "trisha"}, {name: "Unicorn", value: "unicorn"}, {name: "None", value: "none"}];

const Widget = () => {
  const [pageIndex, setPageIndex] = useSyncedState("pageIndex", 0);
  const [pages, setPages] = useSyncedState("pages", [{title: "", content: "", color: "#f8f8f8", doodle: "trisha"}]);

  usePropertyMenu(
    [
      {
        itemType: 'color-selector',
        propertyName: 'pageColor',
        tooltip: 'Page color',
        selectedOption: pages[pageIndex].color,
        options: BACKGROUND_COLORS.map((color, i) => ({
          option: BACKGROUND_COLORS[i].color,
          tooltip: BACKGROUND_COLORS[i].name
        })),
      },
      {
        itemType: 'separator',
      },
      {
        itemType: 'dropdown',
        propertyName: 'doodle',
        tooltip: 'Doodle',
        selectedOption: pages[pageIndex].doodle,
        options: DOODLES.map((doodle, i) => ({
          option: DOODLES[i].value,
          label: DOODLES[i].name
        }))
      }
    ],
    ({propertyName, propertyValue}) => {
      if (propertyName === "pageColor") {
        setPages(
          pages.map((p, i) => {
            if (i === pageIndex) {
              return {
                ...p,
                color: propertyValue as string
              };
            } else {
              return p;
            }
          })
        );
      } else if (propertyName === "doodle") {
        setPages(
          pages.map((p, i) => {
            if (i === pageIndex) {
              return {
                ...p,
                doodle: propertyValue as string
              };
            } else {
              return p;
            }
          })
        );
      }
    },
  );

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
