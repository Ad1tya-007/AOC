require('dotenv').config();
let fetchData = require('../fetchData');

async function main() {
  try {
    let day = 1;
    let year = 2026;

    // Get the input data
    let input = await fetchData(day, year);

    // Part 1
    function solvePart1(data) {
      let ans = 1;
      let lines = data
        .split('\n')
        .filter((line) => line.trim() !== '')
        .map(Number);
      let map = new Map();

      for (let l of lines) {
        map.set(l, (map.get(l) || 0) + 1);
      }

      let sorted = new Map([...map.entries()].sort((a, b) => b[1] - a[1]));
      let common = Array.from(sorted.keys()).slice(0, 3);
      for (let c of common) {
        ans *= c;
      }

      return ans;
    }

    // Part 2
    function solvePart2(data) {
      let ans = 1;
      let lines = data
        .split('\n')
        .filter((line) => line.trim() !== '')
        .map(Number);
      let map = new Map();

      for (let l of lines) {
        map.set(l, (map.get(l) || 0) + 1);
      }

      let sorted = new Map([...map.entries()].sort((a, b) => a[1] - b[1]));
      let common = Array.from(sorted.keys()).slice(0, 3);
      for (let c of common) {
        ans *= c;
      }

      return ans;
    }

    console.log('Part 1:', solvePart1(input));
    console.log('Part 2:', solvePart2(input));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();
