let frames = 0;

function setup() {
  createCanvas(600, 600);
  frameRate(60);
}

function draw() {
  background(220);
  frames++;
  // console.log(frames);
  drawMenu();
  switch (key) {
    case "1": 
      background("red");
      break;
    case "2":
      background("green");
      break;
    case "3":
      background("blue");
      break;
    case "f":
      drawFrames();
      break;
  }
}

function drawMenu() {
  fill("darkgrey");
  strokeWeight(5);
  stroke(40, 40, 40);
  rect(width/2 - 200, height/2 - 250, 400, 500, 30);
  fill("brown");
  rect(width/2 - 200, height/2 -250, 400, 100, 30, 30, 0, 0);
  fill("aqua");
  textAlign(CENTER, CENTER);
  textSize(50);
  strokeWeight(1);
  stroke(255, 0, 0);
  text("MENU", width/2, height/2 - 200);
  textSize(30);
  strokeWeight(0);
  fill("red");
  text("1. Červená", width/2, height/2 - 70);
  fill("green");
  text("2. Zelená", width/2, height/2 + 30);
  fill("blue");
  text("3. Modrá", width/2, height/2 + 130);
}

function drawFrames() {
  textSize(50);
  textAlign(CENTER, CENTER);
  stroke("blue");
  strokeWeight(5);
  fill("aqua");
  text(frames, width/2, height/2);
}
