const playerContainer = document.querySelector(".player .board");
const computerContainer = document.querySelector(".computer .board");
const newGameButton = document.querySelector(".new-game");
const randomizeButton = document.querySelector(".randomize");
const message = document.querySelector(".message");

function renderBoard(gameboard, container, hideShips = false) {
  container.replaceChildren();

  gameboard.board.forEach((row, y) => {
    row.forEach((ship, x) => {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.x = x;
      cell.dataset.y = y;

      if (ship && ship.isSunk()) {
        cell.classList.add("sunk");
      } else if (ship && !hideShips) {
        cell.classList.add("ship");
      }

      if (
        gameboard.successfulShots.some(
          ([shotX, shotY]) => shotX === x && shotY === y,
        )
      ) {
        cell.classList.add("hit");
      } else if (
        gameboard.missedShots.some(
          ([shotX, shotY]) => shotX === x && shotY === y,
        )
      ) {
        cell.classList.add("miss");
      }

      container.append(cell);
    });
  });
}

export function renderBoards(playerBoard, computerBoard) {
  renderBoard(playerBoard, playerContainer);
  renderBoard(computerBoard, computerContainer, true);
}

export function onCellClick(callback) {
  computerContainer.addEventListener("click", (e) => {
    if (!e.target.classList.contains("cell")) return;

    const coordinates = [
      Number(e.target.dataset.x),
      Number(e.target.dataset.y),
    ];

    callback(coordinates);
  });
}

export function onNewGame(callback) {
  newGameButton.addEventListener("click", callback);
}

export function updateMessage(text) {
  message.textContent = text;
}

export function onRandomize(callback) {
  randomizeButton.addEventListener("click", callback);
}

export function setRandomizeDisabled(disabled) {
  randomizeButton.disabled = disabled;
}

export function renderCoordinates() {
  const columnLabels = document.querySelectorAll(".column-labels");
  const rowLabels = document.querySelectorAll(".row-labels");

  columnLabels.forEach((container) => {
    for (let i = 0; i < 10; i++) {
      const label = document.createElement("span");
      label.textContent = String.fromCharCode(65 + i);
      container.append(label);
    }
  });

  rowLabels.forEach((container) => {
    for (let i = 0; i < 10; i++) {
      const label = document.createElement("span");
      label.textContent = i + 1;
      container.append(label);
    }
  });
}

function formatCoordinates([x, y]) {
  return `${String.fromCharCode(65 + x)}${y + 1}`;
}

export function updateRoundMessage(playerShot, computerShot) {
  const playerResult = playerShot.hit ? "hit" : "missed at";
  const computerResult = computerShot.hit ? "hit" : "missed at";

  const playerCoords = formatCoordinates(playerShot.coordinates);
  const computerCoords = formatCoordinates(computerShot.coordinates);

  updateMessage(
    `You ${playerResult} ${playerCoords}. Computer ${computerResult} ${computerCoords}.`,
  );
}

export function setGameOver(gameOver) {
  computerContainer.classList.toggle("game-over", gameOver);
}
