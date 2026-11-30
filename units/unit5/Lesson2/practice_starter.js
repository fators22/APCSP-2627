// Recovery Day – Student Practice: Refactor This Scene
// Name: ______________________
//
// This sketch works, but it is full of copy-paste code.
// YOUR TASK:
//   1. Find the shapes that repeat (look for the comments).
//   2. Write AT LEAST TWO custom functions with parameters (x, y),
//      for example drawCloud(x, y) and drawFlower(x, y).
//   3. Replace the repeated code in draw() with CALLS to your functions.
//   4. Your picture must look the same when you are done.
//   5. Label one PARAMETER and one ARGUMENT with a comment.
// CHALLENGE: refactor the houses too, then use a for loop to draw the flowers.

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(150, 210, 255);
  noStroke();

  // sun
  fill(255, 210, 0);
  circle(720, 80, 100);

  // ground
  fill(90, 170, 90);
  rect(0, 450, 800, 150);

  // cloud 1
  fill(255);
  ellipse(120, 100, 80, 50);
  ellipse(160, 100, 80, 50);
  ellipse(140, 75, 70, 50);

  // cloud 2
  fill(255);
  ellipse(380, 70, 80, 50);
  ellipse(420, 70, 80, 50);
  ellipse(400, 45, 70, 50);

  // cloud 3
  fill(255);
  ellipse(560, 140, 80, 50);
  ellipse(600, 140, 80, 50);
  ellipse(580, 115, 70, 50);

  // house 1
  fill(200, 90, 70);
  rect(150, 340, 140, 110);
  fill(120, 50, 40);
  triangle(150, 340, 290, 340, 220, 270);
  fill(90, 60, 30);
  rect(205, 390, 30, 60);

  // house 2
  fill(200, 90, 70);
  rect(500, 340, 140, 110);
  fill(120, 50, 40);
  triangle(500, 340, 640, 340, 570, 270);
  fill(90, 60, 30);
  rect(555, 390, 30, 60);

  // flower 1
  fill(40, 120, 40);
  rect(57, 390, 6, 60);
  fill(230, 80, 150);
  circle(45, 390, 25);
  circle(75, 390, 25);
  circle(60, 375, 25);
  circle(60, 405, 25);
  fill(255, 220, 0);
  circle(60, 390, 18);

  // flower 2
  fill(40, 120, 40);
  rect(377, 390, 6, 60);
  fill(230, 80, 150);
  circle(365, 390, 25);
  circle(395, 390, 25);
  circle(380, 375, 25);
  circle(380, 405, 25);
  fill(255, 220, 0);
  circle(380, 390, 18);

  // flower 3
  fill(40, 120, 40);
  rect(437, 390, 6, 60);
  fill(230, 80, 150);
  circle(425, 390, 25);
  circle(455, 390, 25);
  circle(440, 375, 25);
  circle(440, 405, 25);
  fill(255, 220, 0);
  circle(440, 390, 18);

  // flower 4
  fill(40, 120, 40);
  rect(717, 390, 6, 60);
  fill(230, 80, 150);
  circle(705, 390, 25);
  circle(735, 390, 25);
  circle(720, 375, 25);
  circle(720, 405, 25);
  fill(255, 220, 0);
  circle(720, 390, 18);
}
