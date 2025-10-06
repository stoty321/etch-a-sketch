function createGrid(x , y){
    const gridContainer = document.querySelector(".container");

    const containerHeight = gridContainer.clientHeight;
    const containerWidth = gridContainer.clientWidth;

    for(let i = 1; i <= x; i++){
        for(let j = 1; j <= y; j++){        
            const gridSquares = document.createElement("div");
            gridSquares.id = "gridSquares";

            gridSquares.style.height = `${containerHeight/y}px`;
            gridSquares.style.width = `${containerWidth/x}px`;

            gridContainer.appendChild(gridSquares);            
        }
    }

    changeSquareColorMouseOver();   
}

function changeSquareColorMouseOver() {
    const gridSquares = document.querySelectorAll("#gridSquares");

    gridSquares.forEach((square) => {
        let opacity = 0.1;
        square.addEventListener("mouseover", () => {
            let r = getRGBValue();
            let g = getRGBValue();
            let b = getRGBValue();
            
            square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            square.style.opacity = `${opacity}`;
            
            if (opacity <= 1){
                opacity += 0.1;
            }
        });

        
    });
}

function getRGBValue(){
    return Math.floor(Math.random() * 255);
}

const container = document.querySelector(".container");
const body = document.querySelector("body");
const btnGridSize = document.createElement("button");

body.prepend(btnGridSize);

btnGridSize.className = "btnGridSize"
btnGridSize.textContent = "Choose Grid Size"

btnGridSize.addEventListener("click", () =>{
    const gridSquares = document.querySelectorAll("#gridSquares");

    gridSquares.forEach((square) => {
        square.remove();
    });

    let x = Number(prompt("choose how many rows of squares between 1 and 100", 16));
    let y = Number(prompt("choose how many colloms of Sqares between 1 and 100", 16));

    if (   x <= 100 && x > 0
        && y <= 100 && y > 0
    ){
        createGrid(x, y);
    }else{
        alert("Please enter a value between 1 and 100")
    }
});
