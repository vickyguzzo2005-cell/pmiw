
class Juego {
  constructor() {

    this.time = 30;
    this.estado = "inicio";

    this.mostrarPista = false;
    this.mostrarpeluca = false;
    this.mostrarfotos = false;
    this.mostrartrampa = false;
    this.mostrarcuchillo = false;
    this.mostrarguantes = false;

    this.textoinstrucciones = [
      "Para descubrir quien es o donde esta el asesino, debera encontra 3 pistas CLAVES en 30 segundos"
    ];

    this.textoopciones = [
      "El asesino debe ser el payaso real del circo, y el que murio es la verdadera victima",
      "El asesino debio huir hacia el bosque"
    ];

    this.textofinal = [
      "GANASTE: al descubrir quien fue el verdadero asesino, pudieron identificarlo y atraparlo",
      "Perdiste: al querer seguir al asesino al bosque, se encontraron con los lobos y su destino fue la muerte"
    ];

    this.tem = new tiempo(this);
    this.elemento = new objeto(this);
    this.eleccion = new Eleccion(this);
    this.pantallaInicio = new inicio(this);
    this.finales = new finales(this);
  }

  dibujar() {

    if (this.estado === "inicio") {

      this.pantallaInicio.dibujar();

    } else if (this.estado === "creditos") {

      this.finales.creditos();

    } else {

      image(fondo, 0, 0, 800, 400);

      if (this.time > 0) {

        this.elemento.dibujar();
        this.elemento.dibujarLinterna();
        this.elemento.dibujarTextoPista();

        this.tem.tempo();

        if (this.elemento.hayTodasLasPistas() && !this.eleccion.mostrar) {
          this.eleccion.activar();
        }

      } else if (this.time === 0) {

        this.finales.tiempoAgotado();

      }

      this.eleccion.dibujar();
    }
  }

  mousePressed() {

    if (this.estado === "inicio") {

      this.pantallaInicio.mousePressed();

    } else {

      this.elemento.mousePressed();
      this.eleccion.mousePressed();

    }
  }

  mouseReleased() {

    if (this.estado === "jugando") {
      this.elemento.mouseReleased();
    }
  }

  keyPressed() {

    if (key == ' ') {
      musicaSuspenso.play();
    }

    if (key === 'r' || key === 'R') {

      if (this.estado === "creditos") {

        this.estado = "inicio";

      } else {

        this.time = 30;

        this.mostrarPista = false;
        this.mostrarpeluca = false;
        this.mostrarfotos = false;
        this.mostrartrampa = false;
        this.mostrarcuchillo = false;
        this.mostrarguantes = false;

        this.elemento.reiniciar();
        this.eleccion.reiniciar();

        this.estado = "inicio";
      }
    }
  }
}
