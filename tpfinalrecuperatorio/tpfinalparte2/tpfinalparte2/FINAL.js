
class finales {

  constructor(juego) {
    this.juego = juego;
  }

  tiempoAgotado() {

    fill(193, 14, 14);
    rect(20, 30, 760, 340);

    fill(0);
    textAlign(CENTER, CENTER);
    textSize(25);
    text("¡SE ACABÓ EL TIEMPO!", 400, 130);

    textSize(18);
    text("Debes ser más rápido para encontrar las pistas", 400, 180);

    textSize(20);
    text("Presiona R para volver a intentarlo", 400, 250);
  }

  creditos() {

    background(20, 20, 30);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("¡Gracias por jugar!", 400, 100);

    textSize(20);
    text("Hecho por:", 400, 170);

    textSize(24);
    text("guzzo victoria  y julieta martinez", 400, 230);

    textSize(16);
    fill(180);
    text("Presiona R para volver al inicio", 400, 350);
  }
}
