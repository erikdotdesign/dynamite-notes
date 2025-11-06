const { widget } = figma;
const { SVG } = widget;

const PaginationSVG = ({
  pageColor = "#F8F8F8",
  ruleColor = "#A3C5E1",
  legendColor = "#CE8890"
}: {
  pageColor?: string;
  ruleColor?: string;
  legendColor?: string;
}) => {
  return (
    <SVG
      effect={[{
        type: "drop-shadow",
        offset: { x: 4, y: 4 },
        blur: 4,
        color: `#00000040`
      },{
        type: "drop-shadow",
        offset: { x: 0, y: 0 },
        blur: 20,
        color: `#0000001A`
      }]}
      src={
        `
        <svg width="884" height="272" viewBox="0 0 884 272" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M787 11.041L864.5 17.5645L878 77.2842L884 155.07L872.5 194.716V237.373L817.5 251.425H701L644.5 266.479H590.5L539.5 259.454L495.5 272L437.5 266.479H290.5L217.5 259.454L164.5 266.479H101L35.5 272L6.5 266.479L0 214.79L6.5 165.608L11 124.458L16.5 86.3174V31.6162L60 17.5645L117.5 11.041L175 23.5869L234 17.5645L299 23.5869L358.5 17.5645H420.5L495.5 11.041L555.5 17.5645H614.5L669.5 0H732.5L787 11.041Z" fill="${pageColor}"/>
          <path d="M854.22 242H3.25195L3 240H862.048L854.22 242Z" fill="${ruleColor}"/>
          <path d="M878.339 174H5.2207L5.48535 172H878.919L878.339 174Z" fill="${ruleColor}"/>
          <path d="M880.045 106H13.4922L13.7803 104H879.891L880.045 106Z" fill="${ruleColor}"/>
          <path d="M868.949 38H16.3301V36H868.497L868.949 38Z" fill="${ruleColor}"/>
          <path d="M106 266.479H103V12.6855L106 12.3457V266.479Z" fill="${legendColor}"/>
        </svg>
        `
      } />
  );
};

export default PaginationSVG;