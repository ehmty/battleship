import { Ship } from "./ship.js";

test("ship has correct length", () => {
  const ship = new Ship(3);
  expect(ship.length).toBe(3);
});

test("ship sinks when hits reach or exceed its length", () => {
  const ship = new Ship(3);
  expect(ship.isSunk()).toBe(false);
  ship.hit();
  expect(ship.isSunk()).toBe(false);
  ship.hit();
  expect(ship.isSunk()).toBe(false);
  ship.hit();
  expect(ship.isSunk()).toBe(true);
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});
