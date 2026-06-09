const cells = document.querySelectorAll(".cell");

const currentPlayerText =
document.getElementById("currentPlayer");

const resultText =
document.getElementById("resultText");

const scoreX =
document.getElementById("scoreX");

const scoreO =
document.getElementById("scoreO");

const drawScore =
document.getElementById("drawScore");

const friendModeBtn =
document.getElementById("friendMode");

const computerModeBtn =
document.getElementById("computerMode");

const newGameBtn =
document.getElementById("newGameBtn");

const resetScoreBtn =
document.getElementById("resetScoreBtn");

const popup =
document.getElementById("winnerPopup");

const popupText =
document.getElementById("popupText");

const closePopup =
document.getElementById("closePopup");

const winningLine =
document.getElementById("winningLine");

let board =
["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = true;

let gameMode = "friend";

let xWins = 0;
let oWins = 0;
let draws = 0;

const winningCombinations = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

friendModeBtn.addEventListener("click",()=>{

gameMode = "friend";

resultText.textContent =
"Friend Mode Activated";

});

computerModeBtn.addEventListener("click",()=>{

gameMode = "computer";

resultText.textContent =
"Computer Mode Activated";

});

cells.forEach(cell=>{

cell.addEventListener("click",handleClick);

});

function handleClick(){

const index =
this.dataset.index;

if(
board[index] !== "" ||
!gameActive
){
return;
}

makeMove(index,currentPlayer);

if(
gameMode === "computer" &&
gameActive &&
currentPlayer === "O"
){

setTimeout(computerMove,500);

}

}

function makeMove(index,player){

board[index] = player;

cells[index].textContent =
player;

cells[index].style.color =
player === "X"
?
"#00ffff"
:
"#ff00ff";

checkWinner();

if(gameActive){

currentPlayer =
player === "X"
?
"O"
:
"X";

currentPlayerText.textContent =
currentPlayer;

}

}

function computerMove(){

let emptyCells = [];

board.forEach((cell,index)=>{

if(cell===""){

emptyCells.push(index);

}

});

if(emptyCells.length===0) return;

let randomIndex =
emptyCells[
Math.floor(
Math.random()*emptyCells.length
)
];

makeMove(randomIndex,"O");

}

function checkWinner(){

for(let i=0;i<winningCombinations.length;i++){

let [a,b,c] =
winningCombinations[i];

if(

board[a] &&
board[a]===board[b] &&
board[a]===board[c]

){

gameActive = false;

drawWinningLine(i);

showWinner(board[a]);

return;

}

}

if(!board.includes("")){

draws++;

drawScore.textContent =
draws;

resultText.textContent =
"🤝 Draw Match";

gameActive = false;

}

}

function showWinner(player){

popup.style.display = "flex";

popupText.textContent =
`🏆 Player ${player} Wins!`;

resultText.textContent =
`🏆 Player ${player} Wins!`;

if(player==="X"){

xWins++;

scoreX.textContent =
xWins;

}else{

oWins++;

scoreO.textContent =
oWins;

}

}

closePopup.addEventListener("click",()=>{

popup.style.display = "none";

});

function drawWinningLine(pattern){

const positions = [

[15,55,315,55],
[15,165,315,165],
[15,275,315,275],

[55,15,55,315],
[165,15,165,315],
[275,15,275,315],

[20,20,310,310],
[310,20,20,310]

];

const pos = positions[pattern];

winningLine.setAttribute(
"x1",
pos[0]
);

winningLine.setAttribute(
"y1",
pos[1]
);

winningLine.setAttribute(
"x2",
pos[2]
);

winningLine.setAttribute(
"y2",
pos[3]
);

}

function resetBoard(){

board =
["","","","","","","","",""];

cells.forEach(cell=>{

cell.textContent = "";

});

currentPlayer = "X";

currentPlayerText.textContent =
"X";

gameActive = true;

resultText.textContent =
"New Game Started";

winningLine.setAttribute(
"x1",0
);

winningLine.setAttribute(
"y1",0
);

winningLine.setAttribute(
"x2",0
);

winningLine.setAttribute(
"y2",0
);

popup.style.display = "none";

}

newGameBtn.addEventListener(
"click",
resetBoard
);

resetScoreBtn.addEventListener(
"click",
()=>{

resetBoard();

xWins = 0;
oWins = 0;
draws = 0;

scoreX.textContent = "0";
scoreO.textContent = "0";
drawScore.textContent = "0";

resultText.textContent =
"Scores Reset Successfully";

}
);