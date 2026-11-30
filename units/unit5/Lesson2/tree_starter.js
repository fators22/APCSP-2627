// Recovery Day – Live Refactor DEMO (starting point)
// Three identical trees, copied and pasted. Our job: clean this up.

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(200, 230, 255);
  noStroke();

  // ground
  fill(80, 160, 80);
  rect(0, 450, 800, 150);

  // tree 1
  fill(120, 80, 40);
  rect(140, 350, 20, 100);
  fill(30, 130, 50);
  circle(150, 330, 90);

  // tree 2
  fill(120, 80, 40);
  rect(390, 350, 20, 100);
  fill(30, 130, 50);
  circle(400, 330, 90);

  // tree 3
  fill(120, 80, 40);
  rect(640, 350, 20, 100);
  fill(30, 130, 50);
  circle(650, 330, 90);
}
