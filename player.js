class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 50;
    this.height = 50;

    this.direction = { x: 0, y: 0 };
    this.speed = 5;

    this.image = new Image();
    this.image.src = "./pics/ship.png";
  }

  get left() { return this.x; }
  get right() { return this.x + this.width; }
  get top() { return this.y; }
  get bottom() { return this.y + this.height; }
  get center() { return this.x + this.width / 2; }

  draw(ctx) {
    if (this.image.complete) {
      ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    } else {
      // fallback rectangle if image not loaded yet
      ctx.fillStyle = "white";
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  }

  move(canvasWidth, canvasHeight) {
    this.x += this.speed * this.direction.x;
    this.y += this.speed * this.direction.y;

    // horizontal boundaries
    if (this.x < 0) this.x = 0;
    if (this.x + this.width > canvasWidth) this.x = canvasWidth - this.width;

    // vertical boundaries (optional if you want player to move up/down)
    if (this.y < 0) this.y = 0;
    if (this.y + this.height > canvasHeight) this.y = canvasHeight - this.height;
  }
}

export default Player;
