import "./style.css";
import { playRound, startGame } from "./gameController.js";
import {
  onCellClick,
  updateMessage,
  renderBoards,
  onNewGame,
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
