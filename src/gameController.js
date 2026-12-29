import { Player } from "./player.js";

let player;
let computer;

export function startGame() {
  player = new Player("real");
  computer = new Player("computer");

  player.gameboard.placeShip(5, "horizontal", [0, 1]);
  player.gameboard.placeShip(4, "vertical", [7, 2]);
  player.gameboard.placeShip(3, "horizontal", [1, 6]);
  player.gameboard.placeShip(3, "vertical", [5, 4]);
  player.gameboard.placeShip(2, "horizontal", [8, 9]);

  computer.gameboard.placeShip(5, "vertical", [1, 3]);
  computer.gameboard.placeShip(4, "horizontal", [4, 1]);
  computer.gameboard.placeShip(3, "vertical", [8, 5]);
  computer.gameboard.placeShip(3, "horizontal", [3, 8]);
  computer.gameboard.placeShip(2, "horizontal", [4, 4]);
  
  return {
    playerBoard: player.gameboard,
    computerBoard: computer.gameboard,
  };
}
