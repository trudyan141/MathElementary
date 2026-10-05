/** Shared node presentation; Addition route geometry comes from its region config. */
export function additionMapLayout(displayRatio: number = 1) {
  const ratio = Math.max(0.15, displayRatio);
  return {
    ratio,
    compact: false,
    fontSize: 17,
    discSize: 115,
    labelWidth: 188,
    labelContentWidth: 174,
    labelX: 0,
    labelY: 80,
    spacing: 290,
    firstX: 270,
    tail: 300,
    iconHeight: 46,
    glyphHeight: 17
  };
}
