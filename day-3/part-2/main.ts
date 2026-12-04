import { Vec2 } from "../../lib/vec2";

const map = (await Bun.stdin.text()).trim().split("\n");

const height = map.length;
const width = map[0]!.length;


console.log(`${width} x ${height}`);


const treeLocations: Vec2[] = [];
// tree -> (distance -> [other trees that far apart])
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (map[y]![x] === "#") {
      treeLocations.push(new Vec2(x, y));
    }
  }
}


console.log(treeLocations.length);
const treeSet = new Set<string>();
let n = 0;
for (let i = 0; i < treeLocations.length; i++) {
  for (let j = 0; j < treeLocations.length; j++) {
    if (i === j) {
      continue;
    }

    for (let k = 0; k < treeLocations.length; k++) {
      if (k === i || k === j) {
        continue;
      }


      for (let h = 0; h < treeLocations.length; h++) {
        if (h === i || h === j || h === k) {
          continue;
        }

        const trees = [treeLocations[i]!, treeLocations[j]!, treeLocations[k]!, treeLocations[h]!];

        trees.sort((a, b) => a.y - b.y)

        let [topLeft, topRight, bottomLeft, bottomRight] = trees;

        if (topLeft === undefined || topRight === undefined || bottomLeft === undefined || bottomRight === undefined) {
          console.log("Impossible");
          process.exit(1);
        }

        if (topLeft.x > topRight.x) {
          const temp = topLeft;
          topLeft = topRight;
          topRight = temp;
        }

        if (bottomLeft.x > bottomRight.x) {
          const temp = bottomLeft;
          bottomLeft = bottomRight;
          bottomRight = temp;
        }

        const dist = bottomLeft.distanceSquared(bottomRight);

        if (
          bottomLeft.distanceSquared(topLeft) === dist
        && topLeft.distanceSquared(topRight) === dist
        && topRight.distanceSquared(bottomRight) === dist
           ) {
             const key = `[${topLeft.toString()}], [${topRight.toString()}], [${bottomLeft.toString()}], [${bottomRight.toString()}]`;
             if (!treeSet.has(key)) {
               console.log(`Found tree: ${key}`);
               treeSet.add(key);
             }
           }
        n++;
      }
    }
  }
}

console.log(treeSet.size);
