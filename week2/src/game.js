const board = document.getElementById("mineBoard");

const size = 9; // 9x9
const mines = 10;

for(let i = 0; i < size * size; i++){

    const cell = document.createElement("div");

    cell.classList.add("cell");

    cell.textContent = "";

    board.appendChild(cell);

}