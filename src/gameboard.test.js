import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";

test("places ship horizontally at the given coordinates", () => {
  const gameboard = new Gameboard();

  gameboard.placeShip(3, "horizontal", [2, 4]);

  const ship = gameboard.board[4][2];

  expect(ship).toBeInstanceOf(Ship);
  expect(ship.length).toBe(3);
  expect(gameboard.board[4][3]).toBe(ship);
  expect(gameboard.board[4][4]).toBe(ship);
});

test("places ship vertically at the given coordinates", () => {
  const gameboard = new Gameboard();

  gameboard.placeShip(3, "vertical", [2, 4]);

  const ship = gameboard.board[4][2];

  expect(ship).toBeInstanceOf(Ship);
  expect(gameboard.board[5][2]).toBe(ship);
  expect(gameboard.board[6][2]).toBe(ship);
});

test("prevents placement outside the board", () => {
  const gameboard = new Gameboard();

  expect(() => {
    gameboard.placeShip(3, "vertical", [5, 8]);
  }).toThrow(RangeError);

  expect(() => {
    gameboard.placeShip(3, "horizontal", [8, 5]);
  }).toThrow("ship placement is out of bounds");

  expect(() => {
    gameboard.placeShip(3, "horizontal", [-1, 5]);
  }).toThrow("ship placement is out of bounds");

  expect(() => {
    gameboard.placeShip(3, "horizontal", [5, 10]);
  }).toThrow("ship placement is out of bounds");
});

test("prevents overlapping ships", () => {
  const gameboard = new Gameboard();

  gameboard.placeShip(4, "vertical", [2, 1]);
  expect(() => {
    gameboard.placeShip(3, "horizontal", [1, 2]);
  }).toThrow("ship overlaps another ship");

  gameboard.placeShip(3, "horizontal", [3, 2]);

  expect(() => {
    gameboard.placeShip(4, "vertical", [3, 0]);
  }).toThrow("ship overlaps another ship");
});

test("prevents invalid orientation", () => {
  const gameboard = new Gameboard();

  expect(() => {
    gameboard.placeShip(3, "diagonal", [1, 2]);
  }).toThrow("invalid orientation");
});

test("leaves other cells empty", () => {
  const gameboard = new Gameboard();

  gameboard.placeShip(3, "horizontal", [2, 4]);

  const emptyCells = gameboard.board.flat().filter((cell) => cell === null);

  expect(emptyCells).toHaveLength(97);
});
