
import Player from "./player.js";
import Bullet from "./bullet.js";
import Enemy from "./enemy.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let isGameOver = false;
let score = 0;
let lives =3;

// canvas resize
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const player = new Player(canvas.width / 2 - 25, canvas.height - 100);
const bullets = [];
const enemies = [];
player.move(canvas.width);
player.draw(ctx);

function collisionDetection(A, B) {
  if (!A || !B) return false;

  if (
    A.left < B.right &&
    A.right > B.left &&
    A.top < B.bottom &&
    A.bottom > B.top
  ) {
    return true;
  }
}

// game loop
function loop() {
  if (isGameOver) {
    ctx.fillStyle = "white";
    ctx.font = "48px serif";
    ctx.fillText("Press R to Restart", canvas.width / 2 - 100, canvas.height / 2);
    console.log("GAME OVER");
    return;
  }

  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  //player
  player.move(canvas.width, canvas.height);
  player.draw(ctx);

  // Bullets

  for (let  i = bullets.length-1; i >= 0; i--) {
    bullets[i].move();
    bullets[i].draw(ctx);

    if (bullets[i].bottom < 0) {
      bullets.splice(i, 1);
    }
  }


  // Enemy-Bullet Collision Detection
  for (let i = enemies.length - 1; i >= 0; i--) {   
    enemies[i].move();
    enemies[i].draw(ctx);

    //collision with player
    if (collisionDetection(enemies[i], player)) {
      lives--;
      enemies.splice(i, 1);
      if (lives <= 0) 
      isGameOver = true;
    continue;
    }

    //collision with bullet

    for (let j = bullets.length-1; j >= 0; j--) {
      if (collisionDetection(bullets[j], enemies[i])){
        score += 10;
      
        bullets.splice(j, 1);
        enemies.splice(i, 1);
        break;
        
      }
    }
  }
  // HUD
  ctx.fillStyle = "white";
  ctx.font = "24px serif";
  ctx.fillText(`Score: ${score}`, 20, 40);
  ctx.fillText(`Lives: ${lives}`, 20, 70);
  
  requestAnimationFrame(loop);
}
loop();

//CONTROLS
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {player.direction.x = -1;}
  if(e.key === "ArrowRight") {player.direction.x = 1;}  
  if (e.key === " ") {
    bullets.push(new Bullet(player.center-5 , player.top));

  }
  if (e.key === "r" && isGameOver) {
    //reset game
    isGameOver = false;

    //Restart

    isGameOver= false;
    score = 0;
    lives = 3;
    enemies.length = 0;   
    bullets.length = 0;
    
  }
});


document.addEventListener("keyup",() => {
  player.direction.x = 0;
});

// Spawn Enemies
setInterval(() => {
  if (!isGameOver) {
    enemies.push(new Enemy());
  }
}, 1500);

  
  
