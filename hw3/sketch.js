const colorBackground = '#FFF8E7';
const colorSkin = '#F3E1D3';
const colorHair = '#2A201F';
const colorFrames = '#1C1C1C';
const colorLenses = '#FFFFFF';
const colorNose = '#E5C6B1';
const colorMouth = '#D8706E';

let colorShirt;
let shirtColorIndex = 0;
let isMouthOpen = false;
let isWiggling = false;

function setup() {
  createCanvas(600, 400);
  colorShirt = '#8F9779'; 
}

function draw() {
  background(colorBackground);

  let wiggleOffset = isWiggling ? sin(frameCount * 0.05) * 20 : 0;
  let cx = width / 2 + wiggleOffset;
  let cy = height / 2 - 10;

  // 몸통
  noStroke();
  fill(colorShirt);
  beginShape();
  vertex(cx - 180, height);
  vertex(cx - 180, cy + 120);
  bezierVertex(cx - 120, cy + 90, cx + 120, cy + 90, cx + 180, cy + 120);
  vertex(cx + 180, height);
  endShape(CLOSE);

  // 얼굴, 머리, 눈, 입
  fill(colorSkin);
  rectMode(CENTER);
  rect(cx, cy + 80, 60, 60);
  ellipse(cx - 95, cy, 35, 55);
  ellipse(cx + 95, cy, 35, 55);
  ellipse(cx, cy, 190, 220);
  fill(colorHair);
  arc(cx, cy - 15, 210, 220, PI, TWO_PI);

  fill(colorNose);
  ellipse(cx, cy + 30, 20, 10);

  if (isMouthOpen) {
    fill(colorMouth);
    ellipse(cx, cy + 55, 25, 30);
  } else {
    noFill();
    stroke(colorMouth);
    strokeWeight(4);
    arc(cx, cy + 55, 45, 25, 0, PI);
  }

  // 안경
  fill(colorLenses);
  stroke(colorFrames);
  strokeWeight(5);
  circle(cx - 48, cy + 10, 60);
  circle(cx + 48, cy + 10, 60);
  line(cx - 18, cy + 10, cx + 18, cy + 10);

  // 눈동자
  noStroke();
  fill(colorFrames);
  let pupilOffsetX = map(mouseX, 0, width, -8, 8, true);
  let pupilOffsetY = map(mouseY, 0, height, -8, 8, true);
  circle(cx - 48 + pupilOffsetX, cy + 10 + pupilOffsetY, 14);
  circle(cx + 48 + pupilOffsetX, cy + 10 + pupilOffsetY, 14);
}

// 인터랙션 
function mousePressed() {
  isMouthOpen = !isMouthOpen;
}

function keyPressed() {
  if (key === 'c' || key === 'C') {
    shirtColorIndex++;

    if (shirtColorIndex === 0) colorShirt = '#8F9779';
    else if (shirtColorIndex === 1) colorShirt = '#7895B2';
    else if (shirtColorIndex === 2) colorShirt = '#D8706E';
    else if (shirtColorIndex === 3) colorShirt = '#617143';
    else {
      shirtColorIndex = 0;
      colorShirt = '#8F9779';
    }
  }

  if (key === 'b' || key === 'B') {
    isWiggling = !isWiggling;
  }

  if (key === 'S') {
    saveGif('myAnimatedCaricature.gif', 10);
  }
}
