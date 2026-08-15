const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d'); 
const startBtn = document.getElementById('start-btn');

let score = 0;
let gameOver = false;
let gameWon = false;
let animationId;

const paddle = {
  width: 100,
  height: 12,
  x: canvas.width / 2 - 50,
  y: canvas.height - 25,
  speed: 7,
  dx: 0
};

const ball = {
  x: canvas.width / 2,
  y: canvas.height - 40,
  radius: 7,
  speed: 4,
  dx: 4,
  dy: -4
};

const brickRowCount = 4;
const brickColumnCount = 7;
const brickWidth = 70;
const brickHeight = 20;
const brickPadding = 10;
const brickOffsetTop = 30;
const brickOffsetLeft = 25;

let bricks = [];
function initBricks() {
  bricks = [];
  for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickRowCount; r++) {
      bricks[c][r] = { x: 0, y: 0, status: 1 }; 
    }
  }
}

function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = '#89b4fa';
  ctx.fill();
  ctx.closePath();
}

function drawPaddle() {
  ctx.beginPath();
  ctx.rect(paddle.x, paddle.y, paddle.width, paddle.height);
  ctx.fillStyle = '#f38ba8';
  ctx.fill();
  ctx.closePath();
}

function drawBricks() {
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      if (bricks[c][r].status === 1) {
        const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
        const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
        bricks[c][r].x = brickX;
        bricks[c][r].y = brickY;

        ctx.beginPath();
        ctx.rect(brickX, brickY, brickWidth, brickHeight);
        ctx.fillStyle = r % 2 === 0 ? '#fab387' : '#a6e3a1';
        ctx.fill();
        ctx.closePath();
      }
    }
  }
}

function drawScore() {
  ctx.font = '16px Courier New';
  ctx.fillStyle = '#cdd6f4';
  ctx.fillText(`Score: ${score}`, 15, 20);
}

function movePaddle() {
  paddle.x += paddle.dx;

  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + paddle.width > canvas.width) paddle.x = canvas.width - paddle.width;
}

function moveBall() {
  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
    ball.dx *= -1;
  }

  if (ball.y - ball.radius < 0) {
    ball.dy *= -1;
  }

  if (
    ball.x > paddle.x &&
    ball.x < paddle.x + paddle.width &&
    ball.y + ball.radius > paddle.y
  ) {
    ball.dy = -ball.speed;
  }

  if (ball.y + ball.radius > canvas.height) {
    gameOver = true;
  }
}

function collisionDetection() {
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      const b = bricks[c][r];
      if (b.status === 1) {
        if (
          ball.x > b.x &&
          ball.x < b.x + brickWidth &&
          ball.y > b.y &&
          ball.y < b.y + brickHeight
        ) {
          ball.dy *= -1;
          b.status = 0; 
          score += 10;

          if (score === brickRowCount * brickColumnCount * 10) {
            gameWon = true;
          }
        }
      }
    }
  }
}

function update() {
  if (gameOver) {
    ctx.font = '30px Courier New';
    ctx.fillStyle = '#ff007f';
    ctx.fillText('GAME OVER!', canvas.width / 2 - 80, canvas.height / 2);
    return;
  }

  if (gameWon) {
    ctx.font = '30px Courier New';
    ctx.fillStyle = '#00ff66';
    ctx.fillText('YOU WIN!', canvas.width / 2 - 60, canvas.height / 2);
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBricks();
  drawBall();
  drawPaddle();
  drawScore();

  movePaddle();
  moveBall();
  collisionDetection();

  animationId = requestAnimationFrame(update);
}

function keyDown(e) {
  if (e.key === 'Right' || e.key === 'ArrowRight' || e.key === 'd') {
    paddle.dx = paddle.speed;
  } else if (e.key === 'Left' || e.key === 'ArrowLeft' || e.key === 'a') {
    paddle.dx = -paddle.speed;
  }
}

function keyUp(e) {
  if (
    e.key === 'Right' || e.key === 'ArrowRight' || e.key === 'd' ||
    e.key === 'Left' || e.key === 'ArrowLeft' || e.key === 'a'
  ) {
    paddle.dx = 0;
  }
}

function startGame() {
  cancelAnimationFrame(animationId);
  score = 0;
  gameOver = false;
  gameWon = false;
  
  paddle.x = canvas.width / 2 - 50;
  ball.x = canvas.width / 2;
  ball.y = canvas.height - 40;
  ball.dx = 4;
  ball.dy = -4;

  initBricks();
  update();
}

document.addEventListener('keydown', keyDown);
document.addEventListener('keyup', keyUp);
startBtn.addEventListener('click', startGame);

startGame();