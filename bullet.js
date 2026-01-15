class Bullet {
constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 10;
    this.height = 20;
    this.color = "red";
    this.speed = 5;
    this.image = new Image();
    this.image.src ="./pics/spacebullet.png";
    this.loaded = false;
    this.image.onload = () => {
        this.loaded = true;
    };
}

get left() {
    return this.x;
}

get right() {
    return this.x + this.width;
}

get top() {
    return this.y;
}

get bottom() {
    return this.y + this.height;
}

get center() {
    return this.x + this.width / 2;
}

draw(ctx) {
    if (this.loaded){
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        
    }
    else {
    
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

move() {
    this.y -= this.speed;
}
}

export default Bullet;