import { Ship } from "./ship.js";

export class Gameboard {
  board = Array.from({ length: 10 }, () => Array(10).fill(null));

  placeShip(length, orientation, [x, y]) {
    if (x < 0 || x > 9 || y < 0 || y > 9) {
      throw new RangeError("ship placement is out of bounds");
    }

    if (orientation !== "horizontal" && orientation !== "vertical") {
      throw new Error("invalid orientation");
    }

    if (
      (orientation === "horizontal" && length + x > 10) ||
      (orientation === "vertical" && length + y > 10)
    ) {
      throw new RangeError("ship placement is out of bounds");
    }

    for (let i = 0; i < length; i++) {
      if (
        (orientation === "horizontal" && this.board[y][x + i] !== null) ||
        (orientation === "vertical" && this.board[y + i][x] !== null)
      ) {
        throw new Error("ship overlaps another ship");
      }
    }

    const ship = new Ship(length);

    for (let i = 0; i < length; i++) {
      if (orientation === "horizontal") {
        this.board[y][x + i] = ship;
      } else if (orientation === "vertical") {
        this.board[y + i][x] = ship;
      }
    }
  }
}
