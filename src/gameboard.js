import { Ship } from "./ship.js";

export class Gameboard {
  board = Array.from({ length: 10 }, () => Array(10).fill(null));
  ships = [];
  missedShots = [];
  successfulShots = [];

  placeShip(length, orientation, [x, y]) {
    const isHorizontal = orientation === "horizontal";
    const isVertical = orientation === "vertical";

    if (x < 0 || x > 9 || y < 0 || y > 9) {
      throw new RangeError("ship placement is out of bounds");
    }

    if (!isHorizontal && !isVertical) {
      throw new Error("invalid orientation");
    }

    if ((isHorizontal && length + x > 10) || (isVertical && length + y > 10)) {
      throw new RangeError("ship placement is out of bounds");
    }

    for (let i = 0; i < length; i++) {
      if (
        (isHorizontal && this.board[y][x + i] !== null) ||
        (isVertical && this.board[y + i][x] !== null)
      ) {
        throw new Error("ship overlaps another ship");
      }
    }

    const ship = new Ship(length);
    this.ships.push(ship);

    for (let i = 0; i < length; i++) {
      if (isHorizontal) {
        this.board[y][x + i] = ship;
      } else {
        this.board[y + i][x] = ship;
      }
    }
  }

  receiveAttack([x, y]) {
    if (x < 0 || x > 9 || y < 0 || y > 9) {
      throw new RangeError("attack is out of bounds");
    }

    const ship = this.board[y][x];
    const coordinate = [x, y];
    const alreadyHit = this.successfulShots.some(
      ([shotX, shotY]) => shotX === x && shotY === y,
    );
    const alreadyMissed = this.missedShots.some(
      ([shotX, shotY]) => shotX === x && shotY === y,
    );

    if (alreadyHit || alreadyMissed) {
      throw new Error("coordinate has already been attacked");
    }

    if (ship !== null) {
      ship.hit();
      this.successfulShots.push(coordinate);
      return true;
    }

    this.missedShots.push(coordinate);
    return false;
  }

  areAllShipsSunk() {
    return this.ships.length > 0 && this.ships.every((ship) => ship.isSunk());
  }
}
