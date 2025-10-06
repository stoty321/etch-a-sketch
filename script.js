function createGrid(){
    const gridContainer = document.querySelector(".container");
    for(let x = 0; x < 16; x++){
        for(let y = 0; y < 16; y++){        
            const gridSquares = document.createElement("div");
            gridSquares.className = (x + "," + y);
            gridSquares.id = "gridSquares";
            gridContainer.appendChild(gridSquares);            
        }
    }
    
}

function changeSquareColorMouseOver() {
    const gridSquares = document.querySelectorAll("#gridSquares");

    gridSquares.forEach((square) => {
        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "black";
        });
    });
}

createGrid();
changeSquareColorMouseOver();

