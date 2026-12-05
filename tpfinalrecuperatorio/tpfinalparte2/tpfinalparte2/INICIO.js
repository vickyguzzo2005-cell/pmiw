
class inicio {

  constructor(juego) {
    this.juego = juego;
  }

  dibujar() {

    image(fondoInicio, 0, 0, 800, 400);

    fill(0, 0, 0, 150);
    rect(0, 0, 800, 400);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Misterio en la Cabaña", 400, 100);

    fill(80, 160, 80);
    rect(300, 270, 200, 60, 8);

    fill(255);
    textSize(22);
    text("EMPEZAR", 400, 300);
  }

  mousePressed() {

    if (mouseX > 300 && mouseX < 500 && mouseY > 270 && mouseY < 330) {
      this.juego.estado = "jugando";
      this.juego.time = 30;
    }
  }
}
