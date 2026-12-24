// filter.js: slide a small filter across a picture.
// This is the real code the toy runs, shown as it is.

// A picture is rows of numbers: 0 is paper, 1 is ink.
// A filter is a small square of numbers you choose:
// 3 rows of 3 here, each from -4 to 4.

// One spot: lay the filter on the picture with its
// top-left corner at row r, column c. Multiply each
// square by the filter number lying on top of it,
// then add up all nine answers.
export function oneSpot(picture, filter, r, c) {
  let total = 0;
  for (let i = 0; i < filter.length; i++) {
    for (let j = 0; j < filter[i].length; j++) {
      total += picture[r + i][c + j] * filter[i][j];
    }
  }
  return total;
}

// The map: one spot for every place the filter fits
// inside the picture, row by row, left to right. The
// same nine numbers are used at every spot.
// A 3-wide filter fits 2 fewer times than the picture
// is wide, so the map comes out 2 squares smaller.
export function slide(picture, filter) {
  const rows = picture.length - filter.length + 1;
  const cols = picture[0].length - filter[0].length + 1;
  const map = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push(oneSpot(picture, filter, r, c));
    }
    map.push(row);
  }
  return map;
}
