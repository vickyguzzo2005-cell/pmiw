
class tiempo {

  constructor(juego) {
    this.juego = juego;
    this.x = 360;
    this.y = 20;
  }

  tempo() {

    textSize(20);
    fill(200);
    text(this.juego.time, this.x, this.y);

    if (frameCount % 30 == 0 && this.juego.time > 0) {
      this.juego.time--;
    }
  }
}
