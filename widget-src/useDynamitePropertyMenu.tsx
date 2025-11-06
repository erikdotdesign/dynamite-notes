import { Doodle, Page } from "./Page";

const { widget } = figma;
const { usePropertyMenu } = widget;

const BACKGROUND_COLORS = [{color: "#f8f8f8", name: "White"}, {color: "#D7E3FC", name: "Blue"}, {color: "#FEDCDC", name: "Red"}, {color: "#FCFCA6", name: "Yellow"}, {color: "#D8F3DC", name: "Green"}];
const DOODLES = [{name: "Liger", value: "liger"}, {name: "Trisha", value: "trisha"}, {name: "Unicorn", value: "unicorn"}, {name: "None", value: "none"}];

const useDynamitePropertyMenu = ({
  pages,
  pageIndex,
  setPages
}: {
  pages: Page[];
  pageIndex: number;
  setPages: (pages: Page[]) => void;
}) => {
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
                doodle: propertyValue as Doodle
              };
            } else {
              return p;
            }
          })
        );
      }
    },
  );
};

export default useDynamitePropertyMenu;