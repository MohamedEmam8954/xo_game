console.log("XO Game Started");
const cells = document.querySelectorAll(".cell");
console.log(cells);
cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        console.log("Cell clicked");
    });
});