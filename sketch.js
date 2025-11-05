let points = [];
let fountains;
let allFountains = [];
const HIGH_DENSITY_THRESHOLD = 40; // Only show fountains above this density

async function setup() {
  createCanvas(600, 600);
  fountains = await loadJSON("water.json");
  processFountains();
  background(255);
  mapFountains();
  noStroke();
  noLoop();

  // Calculate density for all fountains
  for (let fountain of allFountains) {
    fountain.calDensity();
  }
}

function draw() {
  for (let fountain of allFountains) {
    fountain.adjustColor(HIGH_DENSITY_THRESHOLD);
    if (fountain.color) { 
      fountain.show();
    }
  }
}

// Fountain class
class Fountain {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.densityCount = 0;
    this.color = null; 
  }

  show() {
    push();
    fill(this.color);
    rect(this.x, this.y, 30);
    pop();
  }

  calDensity() {
    for (let otherFountain of allFountains) {
      let proximity = dist(this.x, this.y, otherFountain.x, otherFountain.y);
      if (proximity === 0) continue;
      if (proximity <= 30) this.densityCount++;
    }
  }

  adjustColor(threshold) {
    if (this.densityCount > threshold && this.densityCount <= 50) {
      this.color = "blue"; // medium-high density
    } else if (this.densityCount > 50) {
      this.color = "darkblue"; // highest density
    } else {
      this.color = "lightblue"; // hide low-density fountains
    }
  }
}

// Map fountain coordinates
function mapFountains() {
  const minLon = findMin(points, "lon");
  const maxLon = findMax(points, "lon");
  const minLat = findMin(points, "lat");
  const maxLat = findMax(points, "lat");

  for (let point of points) {
    let x = map(point.lon, minLon, maxLon, 0, width);
    let y = map(point.lat, minLat, maxLat, height, 0);
    allFountains.push(new Fountain(x, y));
  }
}

function findMin(arr, key) {
  return Math.min(...arr.map(p => p[key]));
}

function findMax(arr, key) {
  return Math.max(...arr.map(p => p[key]));
}
