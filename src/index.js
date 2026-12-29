import "./style.css";
import { playRound, startGame, randomizeShips } from "./gameController.js";
import {
  onCellClick,
  updateMessage,
  renderBoards,
  onNewGame,
  onRandomize,
} from "./domController.js";

let { playerBoard, computerBoard } = startGame();

renderBoards(playerBoard, computerBoard);

onCellClick((coordinates) => {
  playRound(coordinates);
  renderBoards(playerBoard, computerBoard);
});

onNewGame(() => {
  ({ playerBoard, computerBoard } = startGame());

  renderBoards(playerBoard, computerBoard);

  updateMessage("");
});

onRandomize(() => {
  playerBoard = randomizeShips();
  renderBoards(playerBoard, computerBoard);
});
