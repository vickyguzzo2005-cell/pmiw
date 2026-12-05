//VIDEO EXPLICATIVOhttps://youtu.be/M8OogNFwEZk

let fondo;
let fondoInicio;
let linterna;
let musicaSuspenso;

let botas;
let cuchillo;
let guantes;
let trampa;
let peluca;
let fotos;

let juego;

function preload() {
  fondo = loadImage('assets/interiorcabana.jpg');
  fondoInicio = loadImage('assets/interiorcabana.jpg');
  linterna = loadImage('assets/linterna.png');

  botas = loadImage('assets/botas.png');
  cuchillo = loadImage('assets/cuchillo.png');
  guantes = loadImage('assets/guantes.png');
  trampa = loadImage('assets/trampa.png');
  peluca = loadImage('assets/peluca.png');
  fotos = loadImage('assets/fotos.png');

  musicaSuspenso = loadSound('assets/suspenso.mp3');
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
}

function draw() {
  juego.dibujar();
}

function mousePressed() {
  juego.mousePressed();
}

function mouseReleased() {
  juego.mouseReleased();
}

function keyPressed() {
  juego.keyPressed();
}
