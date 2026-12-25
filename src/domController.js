export function renderBoard(gameboard, container, hideShips = false) {
  container.replaceChildren();

  gameboard.board.forEach((row, y) => {
    row.forEach((ship, x) => {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.x = x;
      cell.dataset.y = y;

      if (ship && !hideShips) {
        cell.classList.add("ship");
      }

      container.append(cell);
    });
  });
}
