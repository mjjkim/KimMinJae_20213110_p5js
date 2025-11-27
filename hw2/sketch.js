function setup() {
  createCanvas(600, 400); // 600x400 캔버스
  noLoop(); // 한 번만 실행
}

function draw() {
  // --- 1. 색상 정의 ---
  const colorBackground = '#FFF8E7'; // 배경색 (따뜻한 크림색)
  const colorSkin = '#F3E1D3';      // 피부색
  const colorHair = '#2A201F';       // 머리카락색
  const colorFrames = '#1C1C1C';     // 안경테/눈동자 색
  const colorLenses = '#FFFFFF';     // 안경알 색
  const colorNose = '#E5C6B1';       // 코 색
  const colorMouth = '#D8706E';      // 입 색
  const colorShirt = '#8F9779';      // 셔츠 색상 (차분한 올리브 그린)

  // --- 2. 배경 ---
  background(colorBackground);

  // --- 3. 비율 조정을 위한 기준 좌표 ---
  let cx = width / 2;
  let cy = height / 2 - 10; // y축 중심을 10px 위로

  // --- 4. 몸통 (비율 축소) ---
  noStroke();
  fill(colorShirt);
  beginShape();
  vertex(cx - 180, height);
  vertex(cx - 180, cy + 120);
  bezierVertex(cx - 120, cy + 90, cx + 120, cy + 90, cx + 180, cy + 120);
  vertex(cx + 180, height);
  endShape(CLOSE);

  // --- 5. 목 ---
  fill(colorSkin);
  rectMode(CENTER);
  rect(cx, cy + 80, 60, 60);

  // --- 6. 얼굴과 귀 ---
  ellipse(cx - 95, cy, 35, 55);  // 왼쪽 귀
  ellipse(cx + 95, cy, 35, 55);  // 오른쪽 귀
  ellipse(cx, cy, 190, 220); // 얼굴형

  // --- 7. 머리카락 (가르마 없는 스타일로 수정) ---
  fill(colorHair);
  noStroke();
  // arc() 함수를 사용하여 이마를 덮는 둥근 '바가지 머리' 스타일을 표현
  arc(cx, cy - 15, 210, 220, PI, TWO_PI);


  // --- 8. 코와 입 ---
  fill(colorNose);
  ellipse(cx, cy + 30, 20, 10);
  noFill();
  stroke(colorMouth);
  strokeWeight(4);
  arc(cx, cy + 55, 45, 25, 0, PI);

  // --- 9. 안경과 눈 ---
  fill(colorLenses);
  stroke(colorFrames);
  strokeWeight(5);
  circle(cx - 48, cy + 10, 60); // 왼쪽 알
  circle(cx + 48, cy + 10, 60); // 오른쪽 알

  stroke(colorFrames);
  strokeWeight(5);
  line(cx - 18, cy + 10, cx + 18, cy + 10); // 브릿지

  noStroke();
  fill(colorFrames);
  circle(cx - 48, cy + 10, 14); // 왼쪽 눈동자
  circle(cx + 48, cy + 10, 14); // 오른쪽 눈동자
}

// 's' 키를 누르면 이미지 파일로 저장
function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('myCaricature_Final_NoPart', 'png');
  }
}