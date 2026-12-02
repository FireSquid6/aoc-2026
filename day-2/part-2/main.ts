import { DefaultMap } from "../../lib/defaultmap";


const program = (await Bun.stdin.text()).trim();
const map = new DefaultMap<string, number>(0);


for (const char of program) {
  map.set(char, map.get(char) + 1);
}

console.log(map);

let current = "r";
let distance = 0;
const waypoints = "roygbv"
const toUse = new Set(["o", "y", "g", "b", "v"]);

function getNextToUse(current: string): string {
  const waypointsDuplicate = [...waypoints];
  waypointsDuplicate.sort((a, b) => {
    return distanceFrom(current, b) - distanceFrom(current, a);
  });
  console.log(`  Sorted: ${waypointsDuplicate}`);

  let index = 0;

  while (!toUse.has(waypointsDuplicate[index]!)) {
    console.log(`  We can't use ${waypointsDuplicate[index]!}`)
    index++;
  }

  return waypointsDuplicate[index]!;

}

function distanceFrom(start: string, end: string) {
  let dist = 0;
  let s = 0;
  let e = 0;

  while (waypoints[s] !== start) {
    s++;
  }
  while (waypoints[e] !== end) {
    e++;
  }

  while (s !== e) {
    s++;
    dist++;

    if (s >= waypoints.length) {
      s = 0;
    }
  }

  return dist;

}


while (toUse.size > 0) {
  console.log(`Using: ${current}. ${map.get(current)} instructions`)
  distance += 6 * map.get(current);
  map.set(current, 0);
  console.log(`  Done, at: ${distance}`)

  const prevCurrent = current;

  current = getNextToUse(current); 
  distance += distanceFrom(prevCurrent, current);
  map.set(current, map.get(current) - 1);
  console.log(`  Next, using: ${current}. Immediately ${distanceFrom(prevCurrent, current)} away`);

  toUse.delete(prevCurrent);
}

console.log(distance);
