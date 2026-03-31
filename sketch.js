let boxSize = 100;
let targetX, targetY; // 隨機塗色方框的索引
let gameState = 'START'; // 狀態：START, PLAY, WIN, LOSE
let gameDuration = 20; // 遊戲限時秒數
let startTime; // 記錄遊戲開始的時間（毫秒）

function setup() {
  createCanvas(windowWidth, windowHeight);
  initGame();
}

function initGame() {
  // 隨機選定一個方框的座標索引
  targetX = floor(random(width / boxSize));
  targetY = floor(random(height / boxSize));
}

function draw() {
  background(220);

  if (gameState === 'START') {
    drawScreen("尋找隱藏的顏色", "點擊任何地方開始遊戲");
  } else if (gameState === 'PLAY') {
    // 計算剩餘時間 (向上取整)
    let timeLeft = ceil(gameDuration - (millis() - startTime) / 1000);
    
    if (timeLeft <= 0) {
      gameState = 'LOSE';
      setTimeout(resetToStart, 1000);
    }

    drawGrid();

    // 顯示倒數計時 UI
    push();
    fill(255, 0, 0);
    noStroke();
    textSize(32);
    textAlign(LEFT, TOP);
    text("時間剩餘: " + max(0, timeLeft) + "s", 20, 20);
    pop();
  } else if (gameState === 'WIN') {
    drawScreen("恭喜勝利！", "即將回到主畫面...");
  } else if (gameState === 'LOSE') {
    drawGrid();
    drawScreen("失敗了！", "即將回到主畫面...");
  }
}

function drawGrid() {
  let cols = ceil(width / boxSize);
  let rows = ceil(height / boxSize);

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * boxSize;
      let y = j * boxSize;

      // 繪製方框邊框
      stroke(0);
      // 如果是失敗狀態，顯示隱藏的目標位置
      if (gameState === 'LOSE' && i === targetX && j === targetY) {
        fill(100, 150, 255); // 顯示正確位置的顏色
      } else {
        noFill();
      }
      rect(x, y, boxSize, boxSize);

      // 檢查滑鼠是否在當前方框內
      if (mouseX >= x && mouseX < x + boxSize && mouseY >= y && mouseY < y + boxSize) {
        // 計算目前方框與塗色方框的網格距離
        let d = dist(i, j, targetX, targetY);
        let maxD = dist(0, 0, cols, rows); // 畫布內可能的最大距離

        // 距離越近圓越大，越遠圓越小 (將距離映射至圓的大小)
        let circleSize = map(d, 0, maxD, boxSize, 10);

        fill(255, 0, 0); // 紅色圓形
        noStroke();
        ellipse(x + boxSize / 2, y + boxSize / 2, circleSize);
      }
    }
  }
}

function drawScreen(title, subtitle) {
  textAlign(CENTER, CENTER);
  fill(0);
  noStroke();
  textSize(48);
  text(title, width / 2, height / 2 - 20);
  textSize(24);
  text(subtitle, width / 2, height / 2 + 40);
}

function mousePressed() {
  if (gameState === 'START') {
    gameState = 'PLAY';
    startTime = millis(); // 點擊開始遊戲時，紀錄當前的時間點
  } else if (gameState === 'PLAY') {
    // 判斷點擊的是哪個格子
    let clickedI = floor(mouseX / boxSize);
    let clickedJ = floor(mouseY / boxSize);

    if (clickedI === targetX && clickedJ === targetY) {
      gameState = 'WIN';
      setTimeout(resetToStart, 1000);
    } else {
      gameState = 'LOSE';
      setTimeout(resetToStart, 1000);
    }
  }
}

function resetToStart() {
  initGame();
  gameState = 'START';
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
