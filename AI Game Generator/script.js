const startBtn = document.getElementById('startBtn');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('scoreDisplay');
const messageDisplay = document.getElementById('message');

let player = {x: 50, y: 350, size: 30, color: 'red'};
let elements = [];
let score = 0;
let gameInterval;
let gameRunning = false;

// Генерация элементов тригонометрии
function generateTrigElements(){
  elements = [];
  for(let i=0;i<6;i++){
    let size = 40;
    let angle = Math.floor(Math.random()*90)+30; // 30-120°
    let correct = Math.random()>0.5;
    elements.push({
      x: Math.random()*600+50,
      y: Math.random()*300,
      size: size,
      angle: angle,
      correct: correct,
      color: correct?'green':'orange'
    });
  }
}

function startGame(){
  clearInterval(gameInterval);
  player = {x:50, y:350, size:30, color:'red'};
  score = 0;
  gameRunning = true;
  messageDisplay.textContent = '';
  generateTrigElements();
  gameInterval = setInterval(gameLoop,30);
}

function gameLoop(){
  if(!gameRunning) return;
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Рисуем игрока
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.size, player.size);

  // Рисуем элементы (углы)
  elements.forEach(el=>{
    ctx.fillStyle = el.color;
    ctx.fillRect(el.x, el.y, el.size, el.size);
    ctx.fillStyle = 'black';
    ctx.font = '14px Arial';
    ctx.fillText(el.angle+'°', el.x+5, el.y+25);

    // Столкновение
    if(player.x < el.x+el.size &&
       player.x+player.size > el.x &&
       player.y < el.y+el.size &&
       player.y+player.size > el.y) {
         if(el.correct) score+=10;
         else score-=5;
         // перемещаем элемент
         el.x = Math.random()*600+50;
         el.y = Math.random()*300;
         el.angle = Math.floor(Math.random()*90)+30;
         el.correct = Math.random()>0.5;
         el.color = el.correct?'green':'orange';
    }
  });

  scoreDisplay.textContent = `Очки: ${score}`;

  if(score >= 50) endGame(true);
  if(score < 0) endGame(false);
}

function endGame(win){
  gameRunning = false;
  clearInterval(gameInterval);
  messageDisplay.textContent = win?'Вы выиграли! 🎉':'Вы проиграли 😢';
}

// Управление стрелками
document.addEventListener('keydown',(e)=>{
  if(!gameRunning) return;
  if(e.key==='ArrowUp') player.y-=10;
  if(e.key==='ArrowDown') player.y+=10;
  if(e.key==='ArrowLeft') player.x-=10;
  if(e.key==='ArrowRight') player.x+=10;
  if(player.x<0) player.x=0;
  if(player.x+player.size>canvas.width) player.x=canvas.width-player.size;
  if(player.y<0) player.y=0;
  if(player.y+player.size>canvas.height) player.y=canvas.height-player.size;
});

startBtn.addEventListener('click', startGame);
