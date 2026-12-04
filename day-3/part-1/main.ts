
const map = (await Bun.stdin.text()).trim().split("\n");

const height = map.length;
const width = map[0]!.length;


let squares = 0;
console.log(`${width} x ${height}`);

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (map[y]![x] !== "#") {
      continue;
    }

    for (let xx = x + 1; xx < width; xx++) {
      if (map[y]![xx] === "#") {
        const size = xx - x;

        const yy = y + size;

        if (yy >= height) {
          continue;
        }

        if (map[yy]![x] === "#" && map[yy]![xx] === "#") {
          squares++;
          console.log(`Square found of size ${size} at y=${y}, x=${x}`);
        }
      }
    }
  }
}


console.log(squares);
