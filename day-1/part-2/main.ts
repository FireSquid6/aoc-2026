
const input = await Bun.stdin.text();
const map = new Map<number, number>();

for (const line of input.split("\n")) {
  if (line === "") {
    continue;
  }

  const n = parseInt(line);

  if (map.has(n)) {
    map.set(n, map.get(n)! + 1);
  } else {
    map.set(n, 1);
  }
}


const sortedKeys = map.keys().toArray();

sortedKeys.sort((a, b) => map.get(b)! - map.get(a)!);

console.log(sortedKeys[0]! * sortedKeys[1]! * sortedKeys[2]!)
