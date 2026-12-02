

const program = await Bun.stdin.text();

const waypoints = "roygbv";
const n = waypoints.length;
let distance = 0;
let currentPosition = 0;

for (let i = 0; i < program.length - 1; i++) {
  const char = program[i];

  distance += 1;
  currentPosition += 1;
  if (currentPosition >= n) {
    currentPosition %= n;
  }

  while (waypoints[currentPosition] !== char) {
    distance += 1;
    currentPosition += 1;
    if (currentPosition >= n) {
      currentPosition %= n;
    }
  }
}


console.log(distance);
