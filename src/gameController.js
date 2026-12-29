import {
  setGameOver,
  setRandomizeDisabled,
  updateMessage,
  updateRoundMessage,
} from "./domController.js";
import { Player } from "./player.js";
import { Gameboard } from "./gameboard.js";

let player;
let computer;
let gameOver;
let targetQueue = [];

function placeShipsRandomly(gameboard) {
  const shipLengths = [5, 4, 3, 3, 2];
  const orientations = ["horizontal", "vertical"];

  for (const shipLength of shipLengths) {
    while (true) {
      const orientation = orientations[Math.floor(Math.random() * 2)];
      const coordinates = [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
      ];

      try {
        gameboard.placeShip(shipLength, orientation, coordinates);
        break;
      } catch (error) {
        if (
          error.message === "ship overlaps another ship" ||
          error.message === "ship placement is out of bounds"
        ) {
          continue;
        }
        throw error;
      }
    }
  }
}

export function startGame() {
  player = new Player("real");
  computer = new Player("computer");
  gameOver = false;
  setRandomizeDisabled(false);
  setGameOver(false);
  targetQueue = [];

  placeShipsRandomly(player.gameboard);
  placeShipsRandomly(computer.gameboard);

  return {
    playerBoard: player.gameboard,
    computerBoard: computer.gameboard,
  };
}

function getAdjacentCoordinates([x, y]) {
  const coordinates = [
    [x - 1, y],
    [x + 1, y],
    [x, y - 1],
    [x, y + 1],
  ];

  return coordinates.filter(([x, y]) => x >= 0 && x < 10 && y >= 0 && y < 10);
}

function computerAttack() {
  while (true) {
    const coordinates = targetQueue.length
      ? targetQueue.shift()
      : [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];

    try {
      const hit = player.gameboard.receiveAttack(coordinates);

      if (hit) {
        const adjacentCoordinates = getAdjacentCoordinates(coordinates);
        targetQueue.push(...adjacentCoordinates);
      }

      return { coordinates: coordinates, hit };
    } catch (error) {
      if (error.message === "coordinate has already been attacked") {
        continue;
      }
      throw error;
    }
  }
}

export function playRound(coordinates) {
  if (gameOver) return;

  let playerShot;

  try {
    const hit = computer.gameboard.receiveAttack(coordinates);
    playerShot = { coordinates, hit };
  } catch (error) {
    if (error.message === "coordinate has already been attacked") {
      updateMessage("Already attacked!");
      return;
    }

    throw error;
  }

  setRandomizeDisabled(true);

  if (computer.gameboard.areAllShipsSunk()) {
    updateMessage("You won!");
    gameOver = true;
    setGameOver(true);
    return;
  }

  const computerShot = computerAttack();

  updateRoundMessage(playerShot, computerShot);

  if (player.gameboard.areAllShipsSunk()) {
    updateMessage("Computer won!");
    gameOver = true;
    setGameOver(true);
  }
}

export function randomizeShips() {
  const { successfulShots, missedShots } = computer.gameboard;

  if (successfulShots.length || missedShots.length) {
    return player.gameboard;
  }

  player.gameboard = new Gameboard();
  placeShipsRandomly(player.gameboard);

  return player.gameboard;
}
