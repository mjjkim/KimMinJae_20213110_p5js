function setup() {
  createCanvas(600, 400);
  angleMode(DEGREES);
  
  pixelDensity(1);
  
  // 프레임 속도 조절
  frameRate(15); 
  
}

function draw() {
  background(245, 240, 235); 
  let fc = frameCount * 4; 

  let pulse = sin(fc * 2); 
  let floatY = cos(fc * 1.5) * 10; 

  // 배경 도형
  noStroke();

  // 왼쪽 사각형
  let col1 = color(210, 225, 240);
  let col2 = color(180, 190, 250);
  // frameCount 대신 fc 사용
  let amt = map(sin(fc), -1, 1, 0, 1); 
  fill(lerpColor(col1, col2, amt));
  rect(0, 0, 250, 400);

  // 오른쪽 사각형
  fill(230, 210, 190);
  rect(250, 200, 350, 200);


  // 중심 도형

  // 짙은 파란색 원
  fill(0, 80, 150);
  let circleSize = 180 + (pulse * 15); 
  ellipse(420, 150, circleSize, circleSize);

  // 붉은 계열 삼각형들
  push();
  translate(0, floatY); 

  fill(200, 80, 80);
  triangle(190, 350, 350, 350, 270, 250);
   
  fill(210, 90, 100);
  triangle(220, 340, 320, 340, 270, 280);
   
  fill(230, 130, 130);
  triangle(250, 330, 290, 330, 270, 295);
  pop(); 

  // 왼쪽의 동심원들
  push();
  translate(130, 150); 
   
  // fc를 적용하여 속도 유지
  fill(255, 200, 0); ellipse(0, 0, 150 + sin(fc*2)*2, 150 + sin(fc*2)*2);
  fill(240, 150, 10); ellipse(0, 0, 130, 130);
  fill(235, 180, 50); ellipse(0, 0, 110, 110);
   
  let innerPulse = cos(fc * 5) * 5; 
  fill(230, 200, 70); ellipse(0, 0, 90 + innerPulse, 90 + innerPulse);
  fill(230, 180, 80); ellipse(0, 0, 70, 70);
  fill(230, 160, 90); ellipse(0, 0, 50, 50);
   
  // 반짝임 효과
  if (frameCount % 3 == 0) {
      fill(random(200, 255), 120, 100); 
  } else {
      fill(230, 120, 100);
  }
  ellipse(0, 0, 30, 30);
   
  fill(230, 100, 110); ellipse(0, 0, 10, 10);
  pop();

  // 마무리

  stroke(0); 
  strokeWeight(5); 
   
  // 위쪽 긴 선
  push();
  translate(300, 50); 
  rotate(sin(fc) * 2); 
  line(-250, 0, 250, 0); 
  pop();
   
  strokeWeight(7);
  line(235, 130, 290, 185);
  line(230, 230, 290, 185);

  // 작은 흰색 점들
  noStroke();
  fill(255);
  
  ellipse(450, 220, 20 + sin(fc * 10) * 5);
  ellipse(450, 260, 20 + sin(fc * 10 + 45) * 5);
  ellipse(450, 300, 20 + sin(fc * 10 + 90) * 5);
  ellipse(450, 340, 20 + sin(fc * 10 + 135) * 5);
   
  // 투명한 아치형 도형들
  noStroke();
   
  // 오른쪽 위 아치
  push();
  translate(600, 0);
  rotate(fc * 0.5); // 회전 속도 보정
  fill(230, 150, 150, 100); 
  arc(0, 0, 250, 250, 0, 100);
  pop();

  // 왼쪽 아래 아치
  push();
  translate(0, 400); 
  rotate(-fc * 0.5); 
  fill(220, 150, 150, 100);
  arc(0, 0, 250, 250, 180, 290);
  pop();
}