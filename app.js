let buttons = document.querySelectorAll(".btn");
let reset = document.querySelector("#reset");
let newgame = document.querySelector("#new_g");
let modeBtn = document.querySelector("#mode");
let muteBtn = document.querySelector("#mute");

let message = document.querySelector("#msg");
let mes_cont = document.querySelector(".msg-container");
let turnText = document.querySelector("#turn");

let xScore = document.querySelector("#x-score");
let oScore = document.querySelector("#o-score");

let vsAI = true;
let turnO = true;
let gameOver = false;
let soundOn = true;

let scoreX = 0;
let scoreO = 0;

let clickSound = new Audio("./mixkit-funny-squeaky-toy-hits-2813.mp3");
let winSound = new Audio("./mixkit-cartoon-toy-whistle-616.mp3");
let drawSound = new Audio("./fahhhhh.mp3");

/* 🔊 Sound Function */
const playClick = () => {
    if(!soundOn) return;
    let sound = clickSound.cloneNode();
    sound.play();
};

muteBtn.addEventListener("click", () => {
    soundOn = !soundOn;

    if(soundOn){
        muteBtn.innerText = "Mute 🔇";
    } else {
        muteBtn.innerText = "Unmute 🔊";
    }
});

let win_patterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

modeBtn.addEventListener("click", () => {

    vsAI = !vsAI;
    resetgames();

    if(vsAI){
        modeBtn.innerText = "AI Mode";
    } else {
        modeBtn.innerText = "2 Player Mode";
    }
});

const updateTurn = () => {

    if(gameOver){
        turnText.innerText = "";
        return;
    }

    if(vsAI){
        turnText.innerText = "Your Turn ('O')";
    } else {
        turnText.innerText = turnO ? "Player 'O' Turn" : "Player 'X' Turn";
    }
};

const resetgames = () => {
    gameOver = false;
    turnO = true;
    enablebtn();
    mes_cont.classList.add("hide");
    updateTurn();
};

const disablebtn = () => {
    for(let btn of buttons){
        btn.disabled = true;
    }
};

const enablebtn = () => {
    for(let btn of buttons){
        btn.disabled = false;
        btn.innerText = "";
        btn.classList.remove("win");
    }
};

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {

        if(gameOver || btn.innerText !== "") return;

        playClick();

        if(vsAI){

            btn.innerText = "O";
            btn.disabled = true;

            checkwinner();

            if(!gameOver){
                turnText.innerText = "AI Thinking...";
                setTimeout(() => {
                    aiMove();
                    updateTurn();
                }, 500);
            }

        } else {

            if(turnO){
                btn.innerText = "O";
            } else {
                btn.innerText = "X";
            }

            turnO = !turnO;
            btn.disabled = true;
            checkwinner();
            updateTurn();
        }
    });
});

const aiMove = () => {

    let empty = [];

    buttons.forEach((btn, index) => {
        if(btn.innerText === ""){
            empty.push(index);
        }
    });

    if(empty.length === 0) return;

    let randomIndex = empty[Math.floor(Math.random() * empty.length)];

    buttons[randomIndex].innerText = "X";
    buttons[randomIndex].disabled = true;

    playClick();
    checkwinner();
};

const highlightWin = (pattern) => {
    pattern.forEach(i => {
        buttons[i].classList.add("win");
    });
};

const showwinner = (winner, pattern) => {

    if(soundOn){
        winSound.cloneNode().play();
    }

    gameOver = true;

    if(winner === "X"){
        scoreX++;
        xScore.innerText = scoreX;
    } else {
        scoreO++;
        oScore.innerText = scoreO;
    }

    message.innerText = `Winner: Player '${winner}'`;
    mes_cont.classList.remove("hide");
    disablebtn();
    highlightWin(pattern);
    updateTurn();
};

const showDraw = () => {

    if(soundOn){
        drawSound.cloneNode().play();
    }

    gameOver = true;
    message.innerText = "Game Draw!";
    mes_cont.classList.remove("hide");
    disablebtn();
    updateTurn();
};

const checkDraw = () => {
    for(let btn of buttons){
        if(btn.innerText === ""){
            return false;
        }
    }
    return true;
};

const checkwinner = () => {

    for (let pattern of win_patterns){

        let pos1 = buttons[pattern[0]].innerText;
        let pos2 = buttons[pattern[1]].innerText;
        let pos3 = buttons[pattern[2]].innerText;

        if(pos1 !== "" && pos2 !== "" && pos3 !== ""){
            if(pos1 === pos2 && pos2 === pos3){
                showwinner(pos1, pattern);
                return;
            }
        }
    }

    if(checkDraw()){
        showDraw();
    }
};

newgame.addEventListener("click", resetgames);
reset.addEventListener("click", resetgames);

updateTurn();