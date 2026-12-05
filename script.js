const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const winLines = [
  [0,1,2],[3,4,5],[6,7,8],   // rows
  [0,3,6],[1,4,7],[2,5,8],   // columns
  [0,4,8],[2,4,6]            // diagonals
];

let board, current, gameOver;
let vsComputer = false;
const scores = { X: 0, O: 0, D: 0 };

function newGame() {
  board = Array(9).fill("");
  current = "X";
  gameOver = false;
  cells.forEach((c) => {
    c.textContent = "";
    c.disabled = false;
    c.className = "cell";
  });
  statusText.textContent = "Player X's turn";
}

function getWinner() {
  for (const [a, b, c] of winLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line: [a, b, c] };
    }
  }
  return null;
}

function play(index) {
  if (board[index] || gameOver) return;
  board[index] = current;
  cells[index].textContent = current;
  cells[index].classList.add(current.toLowerCase());

  const result = getWinner();
  if (result) {
    gameOver = true;
    result.line.forEach((i) => cells[i].classList.add("win"));
    statusText.textContent = `Player ${result.player} wins!`;
    scores[result.player]++;
    updateScores();
    return;
  }
  if (!board.includes("")) {
    gameOver = true;
    statusText.textContent = "It's a draw!";
    scores.D++;
    updateScores();
    return;
  }
  current = current === "X" ? "O" : "X";
  statusText.textContent = `Player ${current}'s turn`;

  if (vsComputer && current === "O") {
    setTimeout(computerMove, 400);
  }
}

// Computer: 1) win if it can, 2) block X, 3) take centre, 4) random cell
function computerMove() {
  if (gameOver) return;
  const move = findMove("O") ?? findMove("X") ?? (board[4] === "" ? 4 : null) ?? randomMove();
  play(move);
}

function findMove(player) {
  for (const line of winLines) {
    const marks = line.map((i) => board[i]);
    if (marks.filter((m) => m === player).length === 2 && marks.includes("")) {
      return line[marks.indexOf("")];
    }
  }
  return null;
}

function randomMove() {
  const empty = board.map((v, i) => (v === "" ? i : null)).filter((i) => i !== null);
  return empty[Math.floor(Math.random() * empty.length)];
}

function updateScores() {
  document.getElementById("scoreX").textContent = scores.X;
  document.getElementById("scoreO").textContent = scores.O;
  document.getElementById("scoreD").textContent = scores.D;
}

function setMode(computer) {
  vsComputer = computer;
  document.getElementById("pvc").classList.toggle("active", computer);
  document.getElementById("pvp").classList.toggle("active", !computer);
  newGame();
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (vsComputer && current === "O") return; // wait for the computer
    play(Number(cell.dataset.index));
  });
});
document.getElementById("restart").addEventListener("click", newGame);
document.getElementById("pvp").addEventListener("click", () => setMode(false));
document.getElementById("pvc").addEventListener("click", () => setMode(true));

newGame();
