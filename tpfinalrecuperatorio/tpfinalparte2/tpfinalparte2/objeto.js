
class objeto {

  constructor(juego) {
    this.juego = juego;
    this.x = 0;
    this.y = 0;
    this.pistasEncontradas = 0;
    this.pistasYaApretadas = [];
  }

  hayTodasLasPistas() {
    return this.pistasEncontradas >= 3;
  }

  reiniciar() {
    this.pistasEncontradas = 0;
    this.pistasYaApretadas = [];
  }

  dibujar() {

    image(botas, 510, 300, 50, 50);
    image(cuchillo, 700, 90, 50, 50);
    image(trampa, 400, 200, 50, 50);
    image(guantes, 200, 50, 50, 50);
    image(peluca, 5, 250, 50, 50);
    image(fotos, 150, 325, 50, 50);
  }

  dibujarTextoPista() {

    if (this.juego.mostrarPista === true) {
      fill(255);
      rect(200, 270, 400, 80);
      fill(0);
      textAlign(CENTER, CENTER);
      textSize(16);
      text("El asesino transitó por una zona lodosa", 400, 310);
    }

    if (this.juego.mostrarfotos === true) {
      fill(255);
      rect(200, 270, 400, 80);
      fill(0);
      textAlign(CENTER, CENTER);
      text("Fotos de la víctima muerta", 400, 310);
    }

    if (this.juego.mostrarpeluca === true) {
      fill(255);
      rect(200, 270, 400, 80);
      fill(0);
      textAlign(CENTER, CENTER);
      text("Una peluca de payaso, pero el payaso real no la usaba", 400, 310);
    }

    if (this.juego.mostrartrampa === true) {
      fill(255);
      rect(200, 270, 400, 80);
      fill(0);
      textAlign(CENTER, CENTER);
      text("Una trampa para lobos", 400, 310);
    }

    if (this.juego.mostrarcuchillo === true) {
      fill(255);
      rect(200, 270, 400, 80);
      fill(0);
      textAlign(CENTER, CENTER);
      text("Un cuchillo con restos de sangre fresca", 400, 310);
    }

    if (this.juego.mostrarguantes === true) {
      fill(255);
      rect(200, 270, 400, 80);
      fill(0);
      textAlign(CENTER, CENTER);
      text("Un par de guantes de cuero", 400, 310);
    }
  }

  dibujarLinterna() {

    this.x = constrain(mouseX, 0, width);
    this.y = constrain(mouseY, 0, height);

    push();
    imageMode(CENTER);
    image(linterna, this.x, this.y);
    pop();
  }

  mousePressed() {

    let idPista = "";

    if (mouseX > 510 && mouseX < 560 && mouseY > 300 && mouseY < 350) {

      this.juego.mostrarPista = true;
      this.juego.mostrarfotos = false;
      this.juego.mostrarpeluca = false;
      this.juego.mostrartrampa = false;
      this.juego.mostrarcuchillo = false;
      this.juego.mostrarguantes = false;
      idPista = "botas";

    } else if (mouseX > 150 && mouseX < 200 && mouseY > 325 && mouseY < 375) {

      this.juego.mostrarfotos = true;
      this.juego.mostrarPista = false;
      this.juego.mostrarpeluca = false;
      this.juego.mostrartrampa = false;
      this.juego.mostrarcuchillo = false;
      this.juego.mostrarguantes = false;
      idPista = "fotos";

    } else if (mouseX > 5 && mouseX < 55 && mouseY > 250 && mouseY < 300) {

      this.juego.mostrarpeluca = true;
      this.juego.mostrarPista = false;
      this.juego.mostrarfotos = false;
      this.juego.mostrartrampa = false;
      this.juego.mostrarcuchillo = false;
      this.juego.mostrarguantes = false;
      idPista = "peluca";

    } else if (mouseX > 400 && mouseX < 450 && mouseY > 200 && mouseY < 250) {

      this.juego.mostrarpeluca = false;
      this.juego.mostrarPista = false;
      this.juego.mostrarfotos = false;
      this.juego.mostrartrampa = true;
      this.juego.mostrarcuchillo = false;
      this.juego.mostrarguantes = false;
      idPista = "trampa";

    } else if (mouseX > 700 && mouseX < 750 && mouseY > 90 && mouseY < 140) {

      this.juego.mostrarpeluca = false;
      this.juego.mostrarPista = false;
      this.juego.mostrarfotos = false;
      this.juego.mostrartrampa = false;
      this.juego.mostrarcuchillo = true;
      this.juego.mostrarguantes = false;
      idPista = "cuchillo";

    } else if (mouseX > 200 && mouseX < 250 && mouseY > 50 && mouseY < 100) {

      this.juego.mostrarpeluca = false;
      this.juego.mostrarPista = false;
      this.juego.mostrarfotos = false;
      this.juego.mostrartrampa = false;
      this.juego.mostrarcuchillo = false;
      this.juego.mostrarguantes = true;
      idPista = "guantes";

    } else {

      this.juego.mostrarPista = false;
      this.juego.mostrarfotos = false;
      this.juego.mostrarpeluca = false;
      this.juego.mostrartrampa = false;
      this.juego.mostrarcuchillo = false;
      this.juego.mostrarguantes = false;
    }

    if (idPista !== "" && !this.pistasYaApretadas.includes(idPista)) {
      this.pistasYaApretadas.push(idPista);
      this.pistasEncontradas++;
    }
  }

  mouseReleased() {

    this.juego.mostrarPista = false;
    this.juego.mostrarfotos = false;
    this.juego.mostrarpeluca = false;
    this.juego.mostrartrampa = false;
    this.juego.mostrarcuchillo = false;
    this.juego.mostrarguantes = false;
  }
}
