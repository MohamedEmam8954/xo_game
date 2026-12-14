console.log("XO Game Started");
const cells = document.querySelectorAll(".cell");
console.log(cells);
cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        cell.textContent = currentPlayer;

        if (currentPlayer === "X") {
            currentPlayer = "O";
        } else {
            currentPlayer = "X";
        }
    });
});
let currentPlayer = "X";