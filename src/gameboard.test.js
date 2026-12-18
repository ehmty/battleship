import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";

let gameboard;
beforeEach(() => {
  gameboard = new Gameboard();
});

test("places ship horizontally at the given coordinates", () => {
  gameboard.placeShip(3, "horizontal", [2, 4]);

  const ship = gameboard.board[4][2];

  expect(ship).toBeInstanceOf(Ship);
  expect(ship.length).toBe(3);
  expect(gameboard.board[4][3]).toBe(ship);
  expect(gameboard.board[4][4]).toBe(ship);
});

test("places ship vertically at the given coordinates", () => {
  gameboard.placeShip(3, "vertical", [2, 4]);

  const ship = gameboard.board[4][2];

  expect(ship).toBeInstanceOf(Ship);
  expect(gameboard.board[5][2]).toBe(ship);
  expect(gameboard.board[6][2]).toBe(ship);
});

test("prevents placement outside the board", () => {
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
  expect(() => {
    gameboard.placeShip(3, "diagonal", [1, 2]);
  }).toThrow("invalid orientation");
});

test("leaves other cells empty", () => {
  gameboard.placeShip(3, "horizontal", [2, 4]);

  const emptyCells = gameboard.board.flat().filter((cell) => cell === null);

  expect(emptyCells).toHaveLength(97);
});

test("determines whether or not the attack hit a ship", () => {
  gameboard.placeShip(3, "horizontal", [2, 4]);

  expect(gameboard.receiveAttack([2, 4])).toBe(true);
  expect(gameboard.receiveAttack([0, 0])).toBe(false);
});

test("registers a hit on the correct ship", () => {
  gameboard.placeShip(3, "horizontal", [2, 4]);
  gameboard.receiveAttack([2, 4]);

  expect(gameboard.board[4][2].hits).toBe(1);
});

test("prevents repeated hits on the same coordinate", () => {
  gameboard.placeShip(3, "horizontal", [2, 4]);
  gameboard.receiveAttack([2, 4]);

  expect(() => {
    gameboard.receiveAttack([2, 4]);
  }).toThrow("coordinate has already been attacked");

  expect(gameboard.board[4][2].hits).toBe(1);

  expect(gameboard.successfulShots).toHaveLength(1);
});

test("prevents attacking outside the board", () => {
  expect(() => {
    gameboard.receiveAttack([5, 10]);
  }).toThrow(RangeError);

  expect(() => {
    gameboard.receiveAttack([10, 2]);
  }).toThrow("attack is out of bounds");

  expect(() => {
    gameboard.receiveAttack([-1, 5]);
  }).toThrow("attack is out of bounds");
});

test("records successful or missed shots", () => {
  gameboard.placeShip(3, "horizontal", [2, 4]);
  gameboard.receiveAttack([2, 4]);
  gameboard.receiveAttack([0, 0]);

  expect(gameboard.successfulShots).toEqual([[2, 4]]);
  expect(gameboard.missedShots).toEqual([[0, 0]]);
});

test("prevents repeated missed shots", () => {
  gameboard.receiveAttack([0, 0]);

  expect(() => {
    gameboard.receiveAttack([0, 0]);
  }).toThrow("coordinate has already been attacked");

  expect(gameboard.missedShots).toHaveLength(1);
});

test("returns true all ships are sunk", () => {
  gameboard.placeShip(2, "vertical", [6, 2]);
  gameboard.placeShip(2, "horizontal", [0, 0]);

  gameboard.receiveAttack([6, 2]);
  gameboard.receiveAttack([6, 3]);
  gameboard.receiveAttack([0, 0]);
  gameboard.receiveAttack([1, 0]);

  expect(gameboard.areAllShipsSunk()).toBe(true);
});

test("returns false when not all ships are sunk", () => {
  gameboard.placeShip(2, "vertical", [6, 2]);
  gameboard.placeShip(2, "horizontal", [0, 0]);

  gameboard.receiveAttack([6, 2]);
  gameboard.receiveAttack([6, 3]);

  expect(gameboard.areAllShipsSunk()).toBe(false);
});
