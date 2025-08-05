let board = document.getElementById("board");
let statusText = document.getElementById("status");
let currentPlayer = "X";
let cells = Array(9).fill(null);

function checkWinner() {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8], 
    [0,3,6], [1,4,7], [2,5,8], 
    [0,4,8], [2,4,6]
  ];
  for (let [a,b,c] of wins) {
    if (cells[a] && cells[a] === cells[b] && cells[b] === cells[c]) {
      return cells[a];
    }
  }
  return cells.includes(null) ? null : "Draw";
}

function handleClick(i) {
  if (cells[i] || checkWinner()) return;

  cells[i] = currentPlayer;
  render();

  let winner = checkWinner();
  if (winner) {
    statusText.innerText = winner === "Draw" ? "It's a Draw!" : `Winner: ${winner}`;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }
}

function render() {
  board.innerHTML = "";
  cells.forEach((value, i) => {
    let cell = document.createElement("div");
    cell.className = "cell";
    cell.innerText = value;
    cell.onclick = () => handleClick(i);
    board.appendChild(cell);
  });
}

function resetGame() {
  cells = Array(9).fill(null);
  currentPlayer = "X";
  statusText.innerText = "";
  render();
}

render();
