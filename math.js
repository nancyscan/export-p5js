function processFountains() {
  points = [];

  for (let feature of fountains) {
    const pointStr = feature.Point;
    const borough = feature.Borough;

    if (pointStr && pointStr.startsWith("POINT") && borough === 'M') {
      // Extract numbers between parentheses and split by space
      const coords = pointStr
        .replace("POINT (", "")
        .replace(")", "")
        .split(" ")
        .map(Number);

      const lon = coords[0];
      const lat = coords[1];

      points.push({ lon, lat });
    }
  }
}

function findMin(arr, key) {
  const allkeys = arr.map((item) => item[key]);
  return min(allkeys);
}

function findMax(arr, key) {
  const allkeys = arr.map((item) => item[key]);
  return max(allkeys);
}

function findMedian(arr, key) {
  const allkeys = arr.map((item) => item[key]);
  return median(allkeys);
}

function median(arr) {
  if (!arr.length) return null; // handle empty array
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}
